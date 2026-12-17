import type { LessonDetails } from "./lessonDetails";
export const moreLessons = [
  {
    id: "aws",
    name: "AWS",
    subtitle: "Regions and least privilege",
    question: "What should an application role receive?",
    text: "A region is a geographic deployment area. An availability zone is an isolated location within a region. IAM policies control which actions an identity can perform.",
    check: "What should an application role receive?",
    options: [
      "Only required permissions",
      "Administrator access by default",
      "Every account secret",
    ],
    answer: 0,
    feedback:
      "Only required permissions is the correct choice. Select services around actual workload needs.",
    takeaway: "Select services around actual workload needs.",
    ref: "https://docs.aws.amazon.com/",
  },
  {
    id: "azure",
    name: "Microsoft Azure",
    subtitle: "Resources and managed identities",
    question: "What avoids embedding a cloud password in application code?",
    text: "A resource group organizes related cloud resources. A subscription provides a management and billing boundary. A managed identity lets supported workloads authenticate without embedding a password.",
    check: "What avoids embedding a cloud password in application code?",
    options: [
      "A managed identity",
      "A public source file",
      "A longer resource name",
    ],
    answer: 0,
    feedback:
      "A managed identity is the correct choice. Choose deployment regions and service tiers deliberately.",
    takeaway: "Choose deployment regions and service tiers deliberately.",
    ref: "https://learn.microsoft.com/en-us/azure/",
  },
  {
    id: "gcp",
    name: "Google Cloud",
    subtitle: "Projects and service accounts",
    question: "What represents a workload identity?",
    text: "A project groups resources and configuration. A service account represents a workload identity. IAM bindings assign roles to principals on resources.",
    check: "What represents a workload identity?",
    options: ["A service account", "A browser cookie", "A CSS class"],
    answer: 0,
    feedback:
      "A service account is the correct choice. Grant narrow roles rather than broad project-wide permissions.",
    takeaway: "Grant narrow roles rather than broad project-wide permissions.",
    ref: "https://cloud.google.com/docs",
  },
  {
    id: "terraform",
    name: "Terraform",
    subtitle: "Plans and infrastructure state",
    question: "What previews infrastructure changes?",
    text: "Configuration describes desired infrastructure. State records Terraform\u2019s mapping to managed objects. A plan previews proposed changes before they are applied.",
    check: "What previews infrastructure changes?",
    options: ["A plan", "A Git branch name", "A page refresh"],
    answer: 0,
    feedback:
      "A plan is the correct choice. Review the plan for replacements and destructive operations.",
    takeaway: "Review the plan for replacements and destructive operations.",
    ref: "https://developer.hashicorp.com/terraform/intro",
  },
  {
    id: "nginx",
    name: "NGINX",
    subtitle: "Reverse proxies and upstreams",
    question: "What does a reverse proxy forward requests to?",
    text: "A reverse proxy receives requests and forwards them to an upstream application. An upstream is the destination server or group. A location rule matches request paths.",
    check: "What does a reverse proxy forward requests to?",
    options: ["An upstream application", "A Git commit", "A stylesheet"],
    answer: 0,
    feedback:
      "An upstream application is the correct choice. Configure timeouts, request limits, and forwarded headers deliberately.",
    takeaway:
      "Configure timeouts, request limits, and forwarded headers deliberately.",
    ref: "https://nginx.org/en/docs/",
  },
  {
    id: "linux",
    name: "Linux",
    subtitle: "Files and permissions",
    question: "What controls access to a file?",
    text: "A process is a running program. File permissions determine which identities can read, write, or execute a file. An absolute path starts from the filesystem root.",
    check: "What controls access to a file?",
    options: [
      "Permissions and identity",
      "Its display color",
      "The browser window size",
    ],
    answer: 0,
    feedback:
      "Permissions and identity is the correct choice. Inspect the working directory and ownership before changing files.",
    takeaway:
      "Inspect the working directory and ownership before changing files.",
    ref: "https://www.kernel.org/doc/",
  },
  {
    id: "bash",
    name: "Bash",
    subtitle: "Quoting and argument boundaries",
    question: "Why quote a path variable?",
    text: "A shell parses commands into programs and arguments. Quoting controls how text is expanded and split. An exit status communicates whether a command succeeded.",
    check: "Why quote a path variable?",
    options: [
      "To preserve it as one argument",
      "To encrypt the file",
      "To create a database",
    ],
    answer: 0,
    feedback:
      "To preserve it as one argument is the correct choice. Quote variable expansions when they represent a single argument.",
    takeaway:
      "Quote variable expansions when they represent a single argument.",
    ref: "https://www.gnu.org/software/bash/manual/",
  },
  {
    id: "npm",
    name: "npm",
    subtitle: "Dependencies and lockfiles",
    question: "What records resolved dependency versions?",
    text: "A dependency is a package required by a project. A package script names a command in package.json. A lockfile records resolved dependency versions for repeatable installation.",
    check: "What records resolved dependency versions?",
    options: ["A lockfile", "A component prop", "An HTTP header"],
    answer: 0,
    feedback:
      "A lockfile is the correct choice. Use the project\u2019s existing package manager and review dependency changes.",
    takeaway:
      "Use the project\u2019s existing package manager and review dependency changes.",
    ref: "https://docs.npmjs.com/",
  },
  {
    id: "vite",
    name: "Vite",
    subtitle: "Development server and production builds",
    question:
      "Can browser-delivered environment variables hold private secrets?",
    text: "A development server supports local iteration. A production build prepares optimized assets. Environment variables exposed to client code become part of browser-delivered configuration.",
    check: "Can browser-delivered environment variables hold private secrets?",
    options: ["No", "Yes, always", "Only with a short name"],
    answer: 0,
    feedback:
      "No is the correct choice. Keep private keys in server-side configuration.",
    takeaway: "Keep private keys in server-side configuration.",
    ref: "https://vite.dev/guide/",
  },
  {
    id: "webpack",
    name: "Webpack",
    subtitle: "Modules and bundles",
    question: "What transforms an input file for the module pipeline?",
    text: "A module is a unit of imported code. A bundle combines modules for delivery. Loaders transform supported inputs, while plugins participate in the build process.",
    check: "What transforms an input file for the module pipeline?",
    options: ["A loader", "A database index", "A session cookie"],
    answer: 0,
    feedback:
      "A loader is the correct choice. Inspect the existing configuration before adding another transform.",
    takeaway:
      "Inspect the existing configuration before adding another transform.",
    ref: "https://webpack.js.org/concepts/",
  },
  {
    id: "eslint",
    name: "ESLint",
    subtitle: "Rules and static analysis",
    question: "Does a clean lint run prove an application works?",
    text: "A lint rule identifies a code pattern. Static analysis examines source without executing the application. A configuration selects rules and the files they apply to.",
    check: "Does a clean lint run prove an application works?",
    options: ["No", "Yes", "Only when CSS is present"],
    answer: 0,
    feedback:
      "No is the correct choice. Use rules that prevent actual defects or enforce shared conventions.",
    takeaway:
      "Use rules that prevent actual defects or enforce shared conventions.",
    ref: "https://eslint.org/docs/latest/use/core-concepts/",
  },
  {
    id: "prettier",
    name: "Prettier",
    subtitle: "Formatting and consistency",
    question: "What does a formatter primarily standardize?",
    text: "A formatter rewrites layout according to consistent rules. Formatting concerns presentation such as spacing and line breaks. A formatting check detects files that differ from the configured output.",
    check: "What does a formatter primarily standardize?",
    options: ["Code layout", "Database contents", "Application permissions"],
    answer: 0,
    feedback:
      "Code layout is the correct choice. Keep formatting separate from behavior changes when reviewing code.",
    takeaway:
      "Keep formatting separate from behavior changes when reviewing code.",
    ref: "https://prettier.io/docs/",
  },
  {
    id: "zod",
    name: "Zod",
    subtitle: "Runtime schemas and parsing",
    question: "What should validate external JSON at runtime?",
    text: "A schema describes expected data at runtime. Parsing validates a value and produces a typed result or failure. safeParse returns an explicit success or error outcome.",
    check: "What should validate external JSON at runtime?",
    options: ["A runtime schema", "A type assertion alone", "A variable name"],
    answer: 0,
    feedback:
      "A runtime schema is the correct choice. Validate inputs where they cross system boundaries, including forms, HTTP payloads, and provider output.",
    takeaway:
      "Validate inputs where they cross system boundaries, including forms, HTTP payloads, and provider output.",
    ref: "https://zod.dev/",
  },
  {
    id: "redux",
    name: "Redux",
    subtitle: "Actions and state transitions",
    question: "What calculates the next state?",
    text: "A store holds application state. An action describes something that happened. A reducer calculates the next state from the previous state and an action.",
    check: "What calculates the next state?",
    options: ["A reducer", "A CSS selector", "A database migration"],
    answer: 0,
    feedback:
      "A reducer is the correct choice. Use centralized state when multiple distant parts of an application share substantial behavior.",
    takeaway:
      "Use centralized state when multiple distant parts of an application share substantial behavior.",
    ref: "https://redux.js.org/tutorials/essentials/part-1-overview-concepts",
  },
  {
    id: "zustand",
    name: "Zustand",
    subtitle: "Shared stores and selectors",
    question: "What chooses the store data a component reads?",
    text: "A store holds shared state and update operations. A selector chooses the portion a component reads. An update changes the state observed by subscribers.",
    check: "What chooses the store data a component reads?",
    options: ["A selector", "A Git tag", "A volume"],
    answer: 0,
    feedback:
      "A selector is the correct choice. Keep shared stores focused rather than moving every local input into global state.",
    takeaway:
      "Keep shared stores focused rather than moving every local input into global state.",
    ref: "https://zustand.docs.pmnd.rs/",
  },
  {
    id: "tanstack-query",
    name: "TanStack Query",
    subtitle: "Server state and invalidation",
    question: "What belongs in a query key?",
    text: "A query key identifies cached server data. A query function retrieves that data. Invalidation marks relevant cached results stale so they can be refreshed.",
    check: "What belongs in a query key?",
    options: [
      "Inputs that determine the result",
      "Private credentials",
      "An unrelated color value",
    ],
    answer: 0,
    feedback:
      "Inputs that determine the result is the correct choice. Use keys that include the inputs determining the result, such as a project ID.",
    takeaway:
      "Use keys that include the inputs determining the result, such as a project ID.",
    ref: "https://tanstack.com/query/latest/docs/framework/react/overview",
  },
  {
    id: "react-router",
    name: "React Router",
    subtitle: "Routes and navigation",
    question: "Where must resource authorization be enforced?",
    text: "A route matches a URL to UI. A route parameter carries a dynamic segment such as an item ID. Nested routes compose layouts and child screens.",
    check: "Where must resource authorization be enforced?",
    options: ["On the backend", "Only in a hidden menu", "Only in CSS"],
    answer: 0,
    feedback:
      "On the backend is the correct choice. Use links for navigation and preserve meaningful URLs for reloads and sharing.",
    takeaway:
      "Use links for navigation and preserve meaningful URLs for reloads and sharing.",
    ref: "https://reactrouter.com/start/declarative/routing",
  },
  {
    id: "mysql",
    name: "MySQL",
    subtitle: "Relational constraints and indexes",
    question: "What should guide an index choice?",
    text: "A table organizes rows with defined columns. A constraint protects a data rule. An index supports suitable lookups but adds storage and write overhead.",
    check: "What should guide an index choice?",
    options: [
      "Actual query patterns",
      "The website color",
      "The number of components",
    ],
    answer: 0,
    feedback:
      "Actual query patterns is the correct choice. Use parameterized queries and inspect actual query plans when optimizing.",
    takeaway:
      "Use parameterized queries and inspect actual query plans when optimizing.",
    ref: "https://dev.mysql.com/doc/",
  },
  {
    id: "sqlite",
    name: "SQLite",
    subtitle: "Embedded databases and transactions",
    question: "Does an embedded database remove the need for backups?",
    text: "SQLite is an embedded relational database engine. Database state is commonly stored in a local file. A transaction makes grouped operations commit or roll back together.",
    check: "Does an embedded database remove the need for backups?",
    options: ["No", "Yes", "Only for JSON columns"],
    answer: 0,
    feedback:
      "No is the correct choice. An embedded database avoids running a separate database server, but file permissions, backups, and write concurrency still matter.",
    takeaway:
      "An embedded database avoids running a separate database server, but file permissions, backups, and write concurrency still matter.",
    ref: "https://sqlite.org/docs.html",
  },
  {
    id: "supabase",
    name: "Supabase",
    subtitle: "PostgreSQL and row-level access",
    question: "What controls which rows an application user can access?",
    text: "Supabase provides services around PostgreSQL. Authentication establishes a user identity. Row-level security policies determine which rows an authorized database role may access.",
    check: "What controls which rows an application user can access?",
    options: [
      "Appropriate row-level policies",
      "The button label",
      "The browser theme",
    ],
    answer: 0,
    feedback:
      "Appropriate row-level policies is the correct choice. Enable and verify appropriate policies before exposing application data.",
    takeaway:
      "Enable and verify appropriate policies before exposing application data.",
    ref: "https://supabase.com/docs",
  },
];
export const moreDetails: Record<string, LessonDetails> = {
  aws: {
    terms: [
      ["Definition", "A region is a geographic deployment area"],
      [
        "Related concept",
        "An availability zone is an isolated location within a region",
      ],
      [
        "Application",
        "IAM policies control which actions an identity can perform.",
      ],
    ],
    explanation: [
      "Select services around actual workload needs. Prefer temporary role credentials, explicit permissions, monitoring, and spending controls. A cloud resource can keep incurring charges while an application is idle.",
      "When using AWS, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: '# Example IAM policy action scope\n{"Effect":"Allow","Action":["s3:GetObject"],"Resource":"arn:aws:s3:::example-bucket/*"}',
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  azure: {
    terms: [
      ["Definition", "A resource group organizes related cloud resources"],
      [
        "Related concept",
        "A subscription provides a management and billing boundary",
      ],
      [
        "Application",
        "A managed identity lets supported workloads authenticate without embedding a password.",
      ],
    ],
    explanation: [
      "Choose deployment regions and service tiers deliberately. Apply least privilege to identities and review network exposure before publishing an endpoint. Track usage and clean up resources after experiments.",
      "When using Microsoft Azure, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "# Review resources in a group\naz resource list --resource-group example-group",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  gcp: {
    terms: [
      ["Definition", "A project groups resources and configuration"],
      ["Related concept", "A service account represents a workload identity"],
      ["Application", "IAM bindings assign roles to principals on resources."],
    ],
    explanation: [
      "Grant narrow roles rather than broad project-wide permissions. Understand which project pays for a resource and how the workload authenticates. Avoid downloading persistent keys when supported identity mechanisms meet the need.",
      "When using Google Cloud, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "gcloud config set project example-project\ngcloud projects describe example-project",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  terraform: {
    terms: [
      ["Definition", "Configuration describes desired infrastructure"],
      [
        "Related concept",
        "State records Terraform\u2019s mapping to managed objects",
      ],
      [
        "Application",
        "A plan previews proposed changes before they are applied.",
      ],
    ],
    explanation: [
      "Review the plan for replacements and destructive operations. Protect state because it can contain sensitive values. Coordinate changes through a shared, appropriately locked backend rather than copying state casually.",
      "When using Terraform, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "terraform init\nterraform plan\n# Review before applying changes",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  nginx: {
    terms: [
      [
        "Definition",
        "A reverse proxy receives requests and forwards them to an upstream application",
      ],
      ["Related concept", "An upstream is the destination server or group"],
      ["Application", "A location rule matches request paths."],
    ],
    explanation: [
      "Configure timeouts, request limits, and forwarded headers deliberately. Routing a request through a proxy does not replace authentication in the application. Test path rewriting carefully to avoid sending traffic to the wrong endpoint.",
      "When using NGINX, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  linux: {
    terms: [
      ["Definition", "A process is a running program"],
      [
        "Related concept",
        "File permissions determine which identities can read, write, or execute a file",
      ],
      ["Application", "An absolute path starts from the filesystem root."],
    ],
    explanation: [
      "Inspect the working directory and ownership before changing files. Use ordinary user permissions unless an operation truly needs elevated access. Understand command arguments before running generated shell commands.",
      "When using Linux, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "pwd\nls -l\n# Inspect the current directory and file permissions",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  bash: {
    terms: [
      ["Definition", "A shell parses commands into programs and arguments"],
      ["Related concept", "Quoting controls how text is expanded and split"],
      [
        "Application",
        "An exit status communicates whether a command succeeded.",
      ],
    ],
    explanation: [
      "Quote variable expansions when they represent a single argument. Never assume a path has no spaces. Inspect commands containing deletion, substitution, or redirects before execution, especially when generated from untrusted input.",
      "When using Bash, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: 'project_dir="/tmp/project with spaces"\nprintf "%s\\n" "$project_dir"',
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  npm: {
    terms: [
      ["Definition", "A dependency is a package required by a project"],
      ["Related concept", "A package script names a command in package.json"],
      [
        "Application",
        "A lockfile records resolved dependency versions for repeatable installation.",
      ],
    ],
    explanation: [
      "Use the project\u2019s existing package manager and review dependency changes. npm ci installs according to the lockfile and is suitable for consistent automated builds. Package installation can run scripts, so dependency provenance matters.",
      "When using npm, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "npm ci\nnpm run build",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  vite: {
    terms: [
      ["Definition", "A development server supports local iteration"],
      ["Related concept", "A production build prepares optimized assets"],
      [
        "Application",
        "Environment variables exposed to client code become part of browser-delivered configuration.",
      ],
    ],
    explanation: [
      "Keep private keys in server-side configuration. Development proxy rules help local requests reach an API but are not a production hosting strategy by themselves. Verify a production build before assuming development behavior carries over.",
      "When using Vite, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "export default {\n  server: { port: 5173 }\n};",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  webpack: {
    terms: [
      ["Definition", "A module is a unit of imported code"],
      ["Related concept", "A bundle combines modules for delivery"],
      [
        "Application",
        "Loaders transform supported inputs, while plugins participate in the build process.",
      ],
    ],
    explanation: [
      "Inspect the existing configuration before adding another transform. Large bundles can slow loading, so split substantial optional features where appropriate. Build output should be tested with the intended asset paths and deployment configuration.",
      "When using Webpack, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: 'export default {\n  mode: "production",\n  entry: "./src/index.js"\n};',
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  eslint: {
    terms: [
      ["Definition", "A lint rule identifies a code pattern"],
      [
        "Related concept",
        "Static analysis examines source without executing the application",
      ],
      [
        "Application",
        "A configuration selects rules and the files they apply to.",
      ],
    ],
    explanation: [
      "Use rules that prevent actual defects or enforce shared conventions. A clean lint run does not prove runtime correctness. Review automatic fixes and keep generated files outside ordinary source linting where appropriate.",
      "When using ESLint, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "# Validate source formatting and conventions\nnpx eslint src/",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  prettier: {
    terms: [
      [
        "Definition",
        "A formatter rewrites layout according to consistent rules",
      ],
      [
        "Related concept",
        "Formatting concerns presentation such as spacing and line breaks",
      ],
      [
        "Application",
        "A formatting check detects files that differ from the configured output.",
      ],
    ],
    explanation: [
      "Keep formatting separate from behavior changes when reviewing code. Agree on one formatter configuration and apply it consistently. Formatting cannot validate business logic, permissions, or data integrity.",
      "When using Prettier, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "# Validate source formatting and conventions\nnpx prettier --check src/",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  zod: {
    terms: [
      ["Definition", "A schema describes expected data at runtime"],
      [
        "Related concept",
        "Parsing validates a value and produces a typed result or failure",
      ],
      [
        "Application",
        "safeParse returns an explicit success or error outcome.",
      ],
    ],
    explanation: [
      "Validate inputs where they cross system boundaries, including forms, HTTP payloads, and provider output. Handle validation failures with useful messages. TypeScript types alone do not validate external JSON after compilation.",
      "When using Zod, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "const schema = z.object({ count: z.number().int() });\nconst result = schema.safeParse({ count: 2 });",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  redux: {
    terms: [
      ["Definition", "A store holds application state"],
      ["Related concept", "An action describes something that happened"],
      [
        "Application",
        "A reducer calculates the next state from the previous state and an action.",
      ],
    ],
    explanation: [
      "Use centralized state when multiple distant parts of an application share substantial behavior. Keep state serializable and avoid storing values that can be derived cheaply. Keep network side effects outside pure reducers.",
      "When using Redux, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "const nextState = { ...state, count: state.count + 1 };\n// A reducer returns the next state.",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  zustand: {
    terms: [
      ["Definition", "A store holds shared state and update operations"],
      ["Related concept", "A selector chooses the portion a component reads"],
      ["Application", "An update changes the state observed by subscribers."],
    ],
    explanation: [
      "Keep shared stores focused rather than moving every local input into global state. Subscribe to only the values a component needs. Avoid storing duplicate derived values that can become inconsistent.",
      "When using Zustand, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "const useCounter = create(set => ({\n  count: 0,\n  increment: () => set(s => ({ count: s.count + 1 }))\n}));",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  "tanstack-query": {
    terms: [
      ["Definition", "A query key identifies cached server data"],
      ["Related concept", "A query function retrieves that data"],
      [
        "Application",
        "Invalidation marks relevant cached results stale so they can be refreshed.",
      ],
    ],
    explanation: [
      "Use keys that include the inputs determining the result, such as a project ID. After a mutation, update or invalidate related queries. Distinguish loading, stale cached data, and request errors in the interface.",
      "When using TanStack Query, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: 'useQuery({\n  queryKey: ["project", projectId],\n  queryFn: () => fetchProject(projectId)\n});',
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  "react-router": {
    terms: [
      ["Definition", "A route matches a URL to UI"],
      [
        "Related concept",
        "A route parameter carries a dynamic segment such as an item ID",
      ],
      ["Application", "Nested routes compose layouts and child screens."],
    ],
    explanation: [
      "Use links for navigation and preserve meaningful URLs for reloads and sharing. A client-side route guard is not backend authorization. Validate resource ownership on API operations even when a screen hides a link.",
      "When using React Router, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: '<Routes>\n  <Route path="/projects/:id" element={<Project />} />\n</Routes>',
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  mysql: {
    terms: [
      ["Definition", "A table organizes rows with defined columns"],
      ["Related concept", "A constraint protects a data rule"],
      [
        "Application",
        "An index supports suitable lookups but adds storage and write overhead.",
      ],
    ],
    explanation: [
      "Use parameterized queries and inspect actual query plans when optimizing. Choose indexes for real access patterns. Transactions and migration planning matter when multiple related changes must remain consistent.",
      "When using MySQL, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "SELECT id, name FROM products\nWHERE price >= ?\nORDER BY price;",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  sqlite: {
    terms: [
      ["Definition", "SQLite is an embedded relational database engine"],
      ["Related concept", "Database state is commonly stored in a local file"],
      [
        "Application",
        "A transaction makes grouped operations commit or roll back together.",
      ],
    ],
    explanation: [
      "An embedded database avoids running a separate database server, but file permissions, backups, and write concurrency still matter. Use parameterized statements. Understand the deployment filesystem before depending on a local database file.",
      "When using SQLite, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: "BEGIN;\nINSERT INTO notes (text) VALUES ('Review transaction');\nCOMMIT;",
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
  supabase: {
    terms: [
      ["Definition", "Supabase provides services around PostgreSQL"],
      ["Related concept", "Authentication establishes a user identity"],
      [
        "Application",
        "Row-level security policies determine which rows an authorized database role may access.",
      ],
    ],
    explanation: [
      "Enable and verify appropriate policies before exposing application data. Browser-safe publishable credentials do not replace data access policies, and privileged server credentials must stay private. Test access with more than one account.",
      "When using Supabase, trace a small example from its inputs to its observable result. Record the assumptions about configuration, permissions, and dependencies. Change one condition at a time and predict the outcome before checking it. This makes failures easier to diagnose and prevents a plausible-looking example from being mistaken for a verified solution.",
      "For AI-assisted work, include the relevant configuration, the desired outcome, and constraints that must be preserved. Ask for a focused change and an explicit verification step. Review generated commands before execution, and distinguish documentation or predictions from tests that actually ran.",
    ],
    code: 'const { data, error } = await supabase\n  .from("notes")\n  .select("id, text");\n// Row access still depends on database policies.',
    mistake:
      "Assuming a generated configuration is correct without checking it against the project and verifying its observable behavior.",
  },
};
