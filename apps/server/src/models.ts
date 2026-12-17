import mongoose, { Schema } from "mongoose";
const make = (
  name: string,
  fields: Record<string, any>,
  indexes: any[] = [],
) => {
  const s = new Schema(fields, { timestamps: true });
  for (const i of indexes) s.index(i.fields, i.options);
  return mongoose.model<any>(name, s);
};
export const User = make("User", {
  email: { type: String, unique: true, required: true },
  password: String,
  suggestions: { type: Boolean, default: true },
});
export const Session = make(
  "Session",
  { token: { type: String, unique: true }, user: String, expires: Date },
  [{ fields: { expires: 1 }, options: { expireAfterSeconds: 0 } }],
);
export const Project = make("Project", {
  user: String,
  name: String,
  description: String,
  url: String,
  directory: String,
  thread: String,
});
export const Message = make("Message", {
  user: String,
  project: String,
  role: String,
  text: String,
});
export const Task = make(
  "Task",
  {
    user: String,
    project: String,
    repository: String,
    key: String,
    prompt: String,
    mode: String,
    state: String,
    events: [Schema.Types.Mixed],
    usage: Schema.Types.Mixed,
    error: String,
    diff: String,
    files: String,
  },
  [{ fields: { user: 1, project: 1, key: 1 }, options: { unique: true } }],
);
export const Progress = make(
  "Progress",
  { user: String, topic: String, status: String },
  [{ fields: { user: 1, topic: 1 }, options: { unique: true } }],
);
export const Report = make("Report", {
  user: String,
  project: String,
  cells: [Schema.Types.Mixed],
});

export const Analysis = make(
  "Analysis",
  {
    user: String,
    project: String,
    key: String,
    repository: String,
    fingerprint: String,
    model: String,
    state: String,
    error: String,
    data: Schema.Types.Mixed,
    usage: Schema.Types.Mixed,
    coverage: Schema.Types.Mixed,
    tests: [Schema.Types.Mixed],
  },
  [{ fields: { user: 1, project: 1, key: 1 }, options: { unique: true } }],
);
