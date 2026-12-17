export const topics = [
  "aws",
  "azure",
  "gcp",
  "terraform",
  "nginx",
  "linux",
  "bash",
  "npm",
  "vite",
  "webpack",
  "eslint",
  "prettier",
  "zod",
  "redux",
  "zustand",
  "tanstack-query",
  "react-router",
  "mysql",
  "sqlite",
  "supabase",

  "html",
  "css",
  "javascript",
  "typescript",
  "react",
  "node",
  "express",
  "mongodb",
  "python",
  "git",
  "docker",
  "postgresql",
  "sql",
  "redis",
  "nextjs",
  "tailwind",
  "vue",
  "angular",
  "svelte",
  "fastapi",
  "django",
  "flask",
  "graphql",
  "rest",
  "prisma",
  "jest",
  "vitest",
  "playwright",
  "kubernetes",
  "github-actions",
] as const;
export type Topic = (typeof topics)[number];
export type TaskState =
  "queued" | "running" | "completed" | "failed" | "cancelled" | "interrupted";
export const activeStates = ["queued", "running"];
export function detect(text: string) {
  const aliases: Record<Topic, RegExp> = {
    aws: /\baws\b/i,
    azure: /\bazure\b/i,
    gcp: /\b(?:gcp|google cloud)\b/i,
    terraform: /\bterraform\b/i,
    nginx: /\bnginx\b/i,
    linux: /\blinux\b/i,
    bash: /\bbash\b/i,
    npm: /\bnpm\b/i,
    vite: /\bvite\b/i,
    webpack: /\bwebpack\b/i,
    eslint: /\beslint\b/i,
    prettier: /\bprettier\b/i,
    zod: /\bzod\b/i,
    redux: /\bredux\b/i,
    zustand: /\bzustand\b/i,
    "tanstack-query": /\b(?:tanstack[ -]query|react[ -]query)\b/i,
    "react-router": /\breact[ -]router\b/i,
    mysql: /\bmysql\b/i,
    sqlite: /\bsqlite\b/i,
    supabase: /\bsupabase\b/i,

    html: /\bhtml\b|\.html\b/i,
    css: /\bcss\b|flexbox|\.css\b/i,
    javascript: /javascript|\.jsx?\b/i,
    typescript: /typescript|\.tsx?\b/i,
    react: /\breact\b/i,
    node: /node\.?js|\bnode\b/i,
    express: /\bexpress\b/i,
    mongodb: /mongodb|mongoose/i,
    python: /python|\.py\b/i,
    git: /\bgit\b/i,
    docker: /\bdocker\b/i,
    postgresql: /\bpostgres(?:ql)?\b/i,
    sql: /\bsql\b/i,
    redis: /\bredis\b/i,
    nextjs: /\bnext(?:\.js|js)\b/i,
    tailwind: /\btailwind(?:css)?\b/i,
    vue: /\bvue\b/i,
    angular: /\bangular\b/i,
    svelte: /\bsvelte\b/i,
    fastapi: /\bfastapi\b/i,
    django: /\bdjango\b/i,
    flask: /\bflask\b/i,
    graphql: /\bgraphql\b/i,
    rest: /\brest(?:ful)?\b/i,
    prisma: /\bprisma\b/i,
    jest: /\bjest\b/i,
    vitest: /\bvitest\b/i,
    playwright: /\bplaywright\b/i,
    kubernetes: /\bkubernetes\b/i,
    "github-actions": /\bgithub[ -]actions\b/i,
  };
  return topics.filter((t) => aliases[t].test(text));
}
export type Cell = {
  checkout: string;
  pricing: string;
  passed: boolean;
  detail: string;
  logs: string;
  duration: number;
};
export function upgradePath(
  cells: Cell[],
  start: string,
  end: string,
): string[] | null {
  const pass = new Set(
    cells.filter((c) => c.passed).map((c) => `${c.checkout}/${c.pricing}`),
  );
  if (!pass.has(start) || !pass.has(end)) return null;
  const queue = [[start]];
  const seen = new Set([start]);
  while (queue.length) {
    const p = queue.shift()!;
    const last = p[p.length - 1];
    if (last === end) return p;
    for (const next of pass) {
      const a = last.split("/"),
        b = next.split("/");
      if (
        !seen.has(next) &&
        (a[0] === b[0]) !== (a[1] === b[1]) &&
        b.every((v, i) => Number(v.slice(1)) >= Number(a[i].slice(1)))
      ) {
        seen.add(next);
        queue.push([...p, next]);
      }
    }
  }
  return null;
}
