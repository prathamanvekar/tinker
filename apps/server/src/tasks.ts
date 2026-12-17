import { acquireRepository } from "./repositoryLock.js";
import { modelPolicy } from "./modelPolicy.js";
import { Task, Project, Message } from "./models.js";
import { client } from "./codex.js";
import { git, repository } from "./git.js";
export const taskRuntime = { client };

const controllers = new Map<string, AbortController>();
export async function submit(
  user: string,
  project: any,
  prompt: string,
  mode: string,
  key: string,
) {
  const old = await Task.findOne({ user, project: String(project._id), key });
  if (old) return old;
  const directory = await repository(
    project.directory,
    project.url || undefined,
  );
  const release = acquireRepository(directory);
  try {
    const task = await Task.create({
      user,
      project: String(project._id),
      repository: directory,
      key,
      prompt,
      mode,
      state: "queued",
      events: [],
    });
    await Message.create({
      user,
      project: String(project._id),
      role: "user",
      text: prompt,
    });
    void execute(task, project).finally(() => release());
    return task;
  } catch (e) {
    release();
    throw e;
  }
}
export function cancel(id: string) {
  controllers.get(id)?.abort();
}
async function execute(task: any, project: any) {
  const controller = new AbortController();
  controllers.set(String(task._id), controller);
  const timer = setTimeout(() => controller.abort(), 10 * 60 * 1000);
  try {
    task.state = "running";
    await task.save();
    const sdk = await taskRuntime.client();
    const options = {
      workingDirectory: task.repository,
      sandboxMode:
        task.mode === "ask"
          ? ("read-only" as const)
          : ("workspace-write" as const),
      approvalPolicy: "never" as const,
      networkAccessEnabled: false,
      ...modelPolicy("chat"),
    };
    const thread = project.thread
      ? sdk.resumeThread(project.thread, options)
      : sdk.startThread(options);
    const { events } = await thread.runStreamed(
      "Do not commit, push, deploy, or change branches. Report tests actually run and those not run. Task: " +
        task.prompt,
      { signal: controller.signal },
    );
    let response = "";
    let completed = false;
    for await (const event of events) {
      if (event.type === "thread.started")
        await Project.updateOne(
          { _id: project._id },
          { thread: event.thread_id },
        );
      if (
        event.type === "item.completed" &&
        event.item.type === "agent_message"
      )
        response += event.item.text + "\n";
      if (event.type === "turn.completed") {
        task.usage = event.usage;
        completed = true;
      }
      if (event.type === "turn.failed") throw new Error(event.error.message);
      if (event.type === "error") throw new Error(event.message);
      if (event.type === "item.started" || event.type === "item.completed") {
        const item = event.item;
        if (item.type === "reasoning") continue;
        const summary =
          item.type === "command_execution"
            ? {
                type: item.type,
                status: item.status,
                command: item.command.slice(0, 500),
                exit_code: item.exit_code,
              }
            : item.type === "file_change"
              ? { type: item.type, changes: item.changes }
              : { type: item.type };
        task.events = [...(task.events || []).slice(-99), summary];
        await task.save();
      }
    }
    if (!completed) throw new Error("Codex ended without a completed turn.");
    if (response)
      await Message.create({
        user: task.user,
        project: task.project,
        role: "assistant",
        text: response,
      });
    task.state = "completed";
  } catch (e: any) {
    task.state = controller.signal.aborted ? "cancelled" : "failed";
    task.error = e.message;
  } finally {
    try {
      task.diff = (await git(task.repository, ["diff", "HEAD", "--"])).slice(
        0,
        100000,
      );
      task.files = await git(task.repository, ["status", "--short"]);
    } catch {
      /* unborn HEAD or removed repo */
    }
    await task.save();
    clearTimeout(timer);
    controllers.delete(String(task._id));
  }
}
export async function interruptUnfinished() {
  await Task.updateMany(
    { state: { $in: ["queued", "running"] } },
    {
      $set: {
        state: "interrupted",
        error:
          "Backend restarted. Review repository changes before explicitly retrying.",
      },
    },
  );
}
