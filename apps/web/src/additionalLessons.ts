import { moreLessons, moreDetails } from "./moreLessons";
import type { LessonDetails } from "./lessonDetails";
export const additionalLessons = [
  ...moreLessons,
  {
    id: "git",
    name: "Git",
    subtitle: "Commits and branches",
    question: "Which action selects changes for the next commit?",
    text: "A commit records a snapshot; a branch is a movable pointer to a commit. The working tree contains your current files, while the staging area selects changes for the next commit.",
    check: "Which action selects changes for the next commit?",
    options: ["git add", "git push", "git log"],
    answer: 0,
    feedback:
      "Staging selects changes; committing records them. Pushing transfers commits to a remote.",
    takeaway: "Use small commits that describe one change.",
    ref: "https://git-scm.com/docs/gittutorial",
  },
  {
    id: "docker",
    name: "Docker",
    subtitle: "Images and containers",
    question: "What preserves database data when a container is replaced?",
    text: "An image is a packaged filesystem and startup configuration. A container is a running instance of that image. A volume stores data independently of the container lifecycle.",
    check: "What preserves database data when a container is replaced?",
    options: ["A volume", "The container name", "A published port"],
    answer: 0,
    feedback:
      "Volumes persist separately from the disposable container filesystem.",
    takeaway: "Port publishing connects a host port to a container port.",
    ref: "https://docs.docker.com/get-started/",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    subtitle: "Tables and transactions",
    question: "How should untrusted values enter a SQL query?",
    text: "PostgreSQL stores relational data in tables. A primary key identifies a row; a foreign key links a row to another table. A transaction groups changes into an all-or-nothing operation.",
    check: "How should untrusted values enter a SQL query?",
    options: [
      "Through parameters",
      "By string concatenation",
      "Inside a table name",
    ],
    answer: 0,
    feedback: "Parameters keep data separate from the query structure.",
    takeaway:
      "Use constraints to protect important rules at the database boundary.",
    ref: "https://www.postgresql.org/docs/current/tutorial.html",
  },
  {
    id: "sql",
    name: "SQL",
    subtitle: "Filtering and joining rows",
    question: "Which clause filters rows before grouping?",
    text: "SQL describes operations on relational data. SELECT chooses columns, WHERE filters rows, and JOIN combines related rows. GROUP BY forms groups for aggregate calculations such as COUNT.",
    check: "Which clause filters rows before grouping?",
    options: ["WHERE", "ORDER BY", "SELECT"],
    answer: 0,
    feedback:
      "WHERE filters input rows; HAVING filters groups after aggregation.",
    takeaway:
      "A join can return more rows than either input when several records match.",
    ref: "https://www.postgresql.org/docs/current/tutorial-sql.html",
  },
  {
    id: "redis",
    name: "Redis",
    subtitle: "Cache keys and expiration",
    question: "What does a TTL control?",
    text: "Redis provides fast access to values through keys and supports data structures such as hashes, sets, and lists. A cache stores a reusable copy of data; a TTL limits how long that copy remains available.",
    check: "What does a TTL control?",
    options: [
      "How long a key remains valid",
      "The number of database rows",
      "The server CPU count",
    ],
    answer: 0,
    feedback: "A time-to-live sets an expiration period for a key.",
    takeaway:
      "A cache miss means the application must obtain the value elsewhere.",
    ref: "https://redis.io/docs/latest/develop/",
  },
  {
    id: "nextjs",
    name: "Next.js",
    subtitle: "Server and client rendering",
    question: "Where should a private database credential stay?",
    text: "Next.js builds on React with routing and server capabilities. Server Components render on the server; Client Components support browser state and interaction. A route maps a URL to application content.",
    check: "Where should a private database credential stay?",
    options: [
      "On the server",
      "In a public client component",
      "In browser storage",
    ],
    answer: 0,
    feedback: "Browser-delivered code cannot keep a private credential secret.",
    takeaway: "Keep secrets and privileged data access on the server.",
    ref: "https://nextjs.org/docs",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    subtitle: "Utilities and responsive styles",
    question: "What does a responsive variant change?",
    text: "Tailwind supplies utility classes for individual styling decisions. A spacing utility controls a small rule; responsive variants apply rules at selected breakpoints. Design tokens keep repeated choices consistent.",
    check: "What does a responsive variant change?",
    options: [
      "When a utility applies",
      "The HTML element type",
      "The database schema",
    ],
    answer: 0,
    feedback:
      "Responsive variants apply a utility under a breakpoint condition.",
    takeaway:
      "Start with a readable default layout and add responsive changes only where needed.",
    ref: "https://tailwindcss.com/docs",
  },
  {
    id: "vue",
    name: "Vue.js",
    subtitle: "Reactive data and computed values",
    question: "What belongs in a computed value?",
    text: "Vue builds interfaces from components. Reactive state changes can update the rendered view. A computed value derives information from reactive inputs and should express a calculation rather than an unrelated side effect.",
    check: "What belongs in a computed value?",
    options: [
      "A derived calculation",
      "A database migration",
      "A secret API key",
    ],
    answer: 0,
    feedback:
      "Computed values derive results from their reactive dependencies.",
    takeaway:
      "Props pass data into a component; emitted events communicate actions to a parent.",
    ref: "https://vuejs.org/guide/introduction.html",
  },
  {
    id: "angular",
    name: "Angular",
    subtitle: "Components and dependency injection",
    question: "What does dependency injection supply?",
    text: "Angular organizes interfaces into components with templates. A service contains reusable application behavior. Dependency injection supplies an instance of a service to code that depends on it.",
    check: "What does dependency injection supply?",
    options: [
      "Dependencies such as services",
      "CSS specificity",
      "Database backups",
    ],
    answer: 0,
    feedback:
      "Injection supplies dependencies instead of making every component construct them.",
    takeaway:
      "Keep template logic small and move shared data operations into services.",
    ref: "https://angular.dev/tutorials",
  },
  {
    id: "svelte",
    name: "Svelte",
    subtitle: "Components and reactive interfaces",
    question: "Why derive a value from its inputs?",
    text: "Svelte compiles components into JavaScript that updates the interface. A component combines markup, behavior, and styles. Reactive state is data whose changes are reflected in the view.",
    check: "Why derive a value from its inputs?",
    options: [
      "To avoid duplicated state",
      "To hide validation errors",
      "To disable rendering",
    ],
    answer: 0,
    feedback:
      "Derived values reduce the need to synchronize multiple copies of the same information.",
    takeaway:
      "Derived state should be calculated from its inputs instead of being manually synchronized in several places.",
    ref: "https://svelte.dev/docs/svelte/overview",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    subtitle: "Typed endpoints and validation",
    question: "What should validate an incoming request body?",
    text: "FastAPI is a Python framework for HTTP APIs. A path operation handles a method and URL. Request models describe and validate incoming data, while response models can constrain outgoing data.",
    check: "What should validate an incoming request body?",
    options: [
      "An explicit request model",
      "A comment alone",
      "The endpoint name",
    ],
    answer: 0,
    feedback:
      "Request models describe expected fields and validate input at the boundary.",
    takeaway: "Use clear input models and appropriate HTTP status codes.",
    ref: "https://fastapi.tiangolo.com/tutorial/",
  },
  {
    id: "django",
    name: "Django",
    subtitle: "Models and migrations",
    question: "What applies a recorded schema change to a database?",
    text: "Django is a Python web framework with an ORM, routing, templates, and administration tools. A model describes persisted data. A migration records how the database schema changes over time.",
    check: "What applies a recorded schema change to a database?",
    options: [
      "Running migrations",
      "Renaming the model file",
      "Refreshing the browser",
    ],
    answer: 0,
    feedback: "Migration commands apply the recorded schema changes.",
    takeaway: "Changing a model file alone does not update every database.",
    ref: "https://docs.djangoproject.com/en/stable/intro/",
  },
  {
    id: "flask",
    name: "Flask",
    subtitle: "Routes and request boundaries",
    question: "Should a route trust incoming JSON automatically?",
    text: "Flask is a small Python web framework. A route connects a URL to a view function. Request data is external input and needs validation before it is used by application logic or storage.",
    check: "Should a route trust incoming JSON automatically?",
    options: [
      "No, validate it",
      "Yes, JSON is always safe",
      "Only if the URL is short",
    ],
    answer: 0,
    feedback: "Valid JSON syntax does not establish valid application data.",
    takeaway: "Separate route handling from substantial business behavior.",
    ref: "https://flask.palletsprojects.com/en/stable/tutorial/",
  },
  {
    id: "graphql",
    name: "GraphQL",
    subtitle: "Schemas and field selection",
    question: "What determines which fields a client receives?",
    text: "GraphQL defines a typed API schema and lets clients select fields from it. A query reads data, a mutation requests a change, and a resolver supplies a field value.",
    check: "What determines which fields a client receives?",
    options: [
      "The query selection",
      "The CSS stylesheet",
      "The repository branch",
    ],
    answer: 0,
    feedback: "A GraphQL query selects fields allowed by the schema.",
    takeaway:
      "Selecting fewer fields does not automatically make a request cheap.",
    ref: "https://graphql.org/learn/",
  },
  {
    id: "rest",
    name: "REST APIs",
    subtitle: "Resources and HTTP methods",
    question:
      "Which method should normally retrieve a resource without changing it?",
    text: "A resource is an entity exposed through an API, such as a product. HTTP methods express operations: GET retrieves a representation, while POST commonly creates or processes data. Status codes communicate outcomes.",
    check:
      "Which method should normally retrieve a resource without changing it?",
    options: ["GET", "POST", "DELETE"],
    answer: 0,
    feedback:
      "GET is intended for safe retrieval; an endpoint should not use it for destructive actions.",
    takeaway: "Choose stable resource names and predictable error responses.",
    ref: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
  },
  {
    id: "prisma",
    name: "Prisma",
    subtitle: "Schemas and generated clients",
    question: "What should you inspect before applying a schema migration?",
    text: "Prisma provides database tooling and a typed client. Its schema describes models and relationships. The generated client gives application code a structured interface for database operations.",
    check: "What should you inspect before applying a schema migration?",
    options: [
      "The generated changes and existing data",
      "Only the component CSS",
      "The browser tab title",
    ],
    answer: 0,
    feedback:
      "A migration changes stored structure and may affect existing records.",
    takeaway:
      "Review migrations rather than assuming generated SQL is always suitable for existing production data.",
    ref: "https://www.prisma.io/docs",
  },
  {
    id: "jest",
    name: "Jest",
    subtitle: "Assertions and isolated tests",
    question: "Why mock a paid external provider in tests?",
    text: "Jest is a JavaScript testing framework. An assertion checks an expected result. A mock replaces a dependency so a test can control behavior without calling a real external system.",
    check: "Why mock a paid external provider in tests?",
    options: [
      "To control results without real requests",
      "To make every assertion pass",
      "To remove error handling",
    ],
    answer: 0,
    feedback:
      "A mock makes provider behavior predictable and avoids external usage.",
    takeaway:
      "Test observable behavior, including failure paths, rather than private implementation details.",
    ref: "https://jestjs.io/docs/getting-started",
  },
  {
    id: "vitest",
    name: "Vitest",
    subtitle: "Fast tests and controlled dependencies",
    question: "How should a test wait for an asynchronous result?",
    text: "Vitest is a testing framework commonly used with Vite projects. A test groups an expected behavior; an assertion evaluates the result. Test doubles let you control dependencies, clocks, or failures.",
    check: "How should a test wait for an asynchronous result?",
    options: [
      "Await the actual operation",
      "Assume it finishes immediately",
      "Hide the assertion in a comment",
    ],
    answer: 0,
    feedback: "Awaiting completion connects the assertion to the real result.",
    takeaway:
      "Keep unit tests focused and use integration tests where several components must cooperate.",
    ref: "https://vitest.dev/guide/",
  },
  {
    id: "playwright",
    name: "Playwright",
    subtitle: "Browser workflows and locators",
    question: "Which locator usually survives a harmless layout change?",
    text: "Playwright automates browsers for end-to-end tests. A locator identifies a page element. An assertion checks visible behavior, such as navigation, content, or whether a control becomes enabled.",
    check: "Which locator usually survives a harmless layout change?",
    options: [
      "A meaningful role and accessible name",
      "An arbitrary child position",
      "A generated CSS class",
    ],
    answer: 0,
    feedback: "Roles and accessible names express how a user finds a control.",
    takeaway:
      "Prefer accessible roles and labels over brittle selectors based on incidental markup.",
    ref: "https://playwright.dev/docs/intro",
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    subtitle: "Pods and desired state",
    question: "What provides a stable endpoint for a changing set of Pods?",
    text: "Kubernetes manages container workloads through declared desired state. A Pod runs one or more closely related containers. A Deployment manages replica updates, while a Service provides stable access to selected Pods.",
    check: "What provides a stable endpoint for a changing set of Pods?",
    options: ["A Service", "A local variable", "A Git commit"],
    answer: 0,
    feedback:
      "A Service selects Pods and provides a stable network abstraction.",
    takeaway:
      "Readiness checks determine whether traffic should reach a workload; liveness checks can trigger restarts.",
    ref: "https://kubernetes.io/docs/concepts/",
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    subtitle: "Workflows and continuous integration",
    question: "What groups commands that run on a runner?",
    text: "GitHub Actions runs workflows in response to repository events. A workflow contains jobs, jobs run on runners, and steps execute commands or reusable actions. Secrets provide protected configuration to authorized jobs.",
    check: "What groups commands that run on a runner?",
    options: ["A job", "A database column", "A CSS selector"],
    answer: 0,
    feedback: "A workflow contains jobs, and each job contains steps.",
    takeaway: "Use CI to verify changes consistently before merging.",
    ref: "https://docs.github.com/en/actions",
  },
];
export const additionalDetails: Record<string, LessonDetails> = {
  ...moreDetails,
  git: {
    terms: [
      [
        "Definition",
        "A commit records a snapshot; a branch is a movable pointer to a commit.",
      ],
      [
        "Related concept",
        "The working tree contains your current files, while the staging area selects changes for the next commit.",
      ],
      ["Application", "Check inputs and expected outputs."],
    ],
    explanation: [
      "Use small commits that describe one change. A merge combines histories; a conflict requires a person to choose the intended result. Before accepting an AI-generated Git command, inspect git status and understand whether it rewrites history or discards local edits.",
      "When working with Git, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'git status\ngit add app.js\ngit commit -m "Add input validation"',
    mistake:
      "Treating commit and push as the same operation. Review the assumptions before applying this approach.",
  },
  docker: {
    terms: [
      [
        "Definition",
        "An image is a packaged filesystem and startup configuration.",
      ],
      ["Related concept", "A container is a running instance of that image."],
      [
        "Application",
        "A volume stores data independently of the container lifecycle.",
      ],
    ],
    explanation: [
      "Port publishing connects a host port to a container port. Separate application configuration from image contents, and keep credentials out of Dockerfiles. When asking AI for a container setup, specify the runtime, startup command, required ports, and which directories must persist.",
      "When working with Docker, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "docker build -t my-app .\ndocker run --rm -p 3000:3000 my-app",
    mistake: "Saving important database data only inside a container.",
  },
  postgresql: {
    terms: [
      ["Definition", "PostgreSQL stores relational data in tables."],
      [
        "Related concept",
        "A primary key identifies a row; a foreign key links a row to another table.",
      ],
      [
        "Application",
        "A transaction groups changes into an all-or-nothing operation.",
      ],
    ],
    explanation: [
      "Use constraints to protect important rules at the database boundary. Parameterized queries separate values from SQL instructions. When requesting a schema from AI, describe relationships, uniqueness rules, and expected queries rather than listing field names alone.",
      "When working with PostgreSQL, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "SELECT name FROM products\nWHERE price >= $1\nORDER BY price;",
    mistake: "Assuming application validation replaces database constraints.",
  },
  sql: {
    terms: [
      ["Definition", "SQL describes operations on relational data."],
      [
        "Related concept",
        "SELECT chooses columns, WHERE filters rows, and JOIN combines related rows.",
      ],
      [
        "Application",
        "GROUP BY forms groups for aggregate calculations such as COUNT.",
      ],
    ],
    explanation: [
      "A join can return more rows than either input when several records match. Understand the relationship before interpreting totals. For AI-assisted queries, supply table schemas, sample rows, expected output, and the database dialect. Test the result on a small dataset before using it for reporting.",
      "When working with SQL, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "SELECT customers.name, COUNT(orders.id)\nFROM customers LEFT JOIN orders\nON orders.customer_id = customers.id\nGROUP BY customers.id, customers.name;",
    mistake: "Counting joined rows without considering duplicate matches.",
  },
  redis: {
    terms: [
      [
        "Definition",
        "Redis provides fast access to values through keys and supports data structures such as hashes, sets, and lists.",
      ],
      [
        "Related concept",
        "A cache stores a reusable copy of data; a TTL limits how long that copy remains available.",
      ],
      ["Application", "Check inputs and expected outputs."],
    ],
    explanation: [
      "A cache miss means the application must obtain the value elsewhere. Expiration and invalidation prevent stale data from being reused indefinitely. Describe acceptable staleness and failure behavior when asking AI to add caching. Avoid making cache availability a hidden requirement for every request.",
      "When working with Redis, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'SET product:42 "Notebook" EX 60\nGET product:42',
    mistake:
      "Caching a changing value without an expiration or invalidation strategy.",
  },
  nextjs: {
    terms: [
      [
        "Definition",
        "Next.js builds on React with routing and server capabilities.",
      ],
      [
        "Related concept",
        "Server Components render on the server; Client Components support browser state and interaction.",
      ],
      ["Application", "A route maps a URL to application content."],
    ],
    explanation: [
      "Keep secrets and privileged data access on the server. Add a client boundary where browser APIs or interactive state are required. When requesting Next.js code, state which router the project uses and which parts must be interactive. Data fetching and caching behavior should be checked against the project version.",
      "When working with Next.js, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: '// An interactive component starts with:\n"use client";\nimport { useState } from "react";',
    mistake: "Marking an entire application as client code unnecessarily.",
  },
  tailwind: {
    terms: [
      [
        "Definition",
        "Tailwind supplies utility classes for individual styling decisions.",
      ],
      [
        "Related concept",
        "A spacing utility controls a small rule; responsive variants apply rules at selected breakpoints.",
      ],
      ["Application", "Design tokens keep repeated choices consistent."],
    ],
    explanation: [
      "Start with a readable default layout and add responsive changes only where needed. Repeated utility combinations can belong in a reusable component. Give AI your existing spacing, typography, and color conventions so generated markup matches the rest of the interface. Check keyboard focus and contrast after styling.",
      "When working with Tailwind CSS, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: '<div class="flex flex-col gap-4 md:flex-row">\n  <button class="px-4 py-2">Save</button>\n</div>',
    mistake:
      "Adding many arbitrary values instead of using consistent design tokens.",
  },
  vue: {
    terms: [
      ["Definition", "Vue builds interfaces from components."],
      [
        "Related concept",
        "Reactive state changes can update the rendered view.",
      ],
      [
        "Application",
        "A computed value derives information from reactive inputs and should express a calculation rather than an unrelated side effect.",
      ],
    ],
    explanation: [
      "Props pass data into a component; emitted events communicate actions to a parent. Keep a clear owner for each piece of state. Tell AI whether the project uses the Composition API or Options API, and request component boundaries that match your existing code.",
      "When working with Vue.js, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'import { ref, computed } from "vue";\nconst count = ref(0);\nconst doubled = computed(() => count.value * 2);',
    mistake: "Mutating a prop instead of notifying the component that owns it.",
  },
  angular: {
    terms: [
      [
        "Definition",
        "Angular organizes interfaces into components with templates.",
      ],
      ["Related concept", "A service contains reusable application behavior."],
      [
        "Application",
        "Dependency injection supplies an instance of a service to code that depends on it.",
      ],
    ],
    explanation: [
      "Keep template logic small and move shared data operations into services. A route connects navigation to a component view. When asking AI for Angular code, provide the project version and existing standalone or module-based conventions; mixing styles without checking the application causes integration problems.",
      "When working with Angular, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: '// A template can bind component state:\n<h2>{{ title }}</h2>\n<button (click)="save()">Save</button>',
    mistake:
      "Placing all networking and business rules directly in a template component.",
  },
  svelte: {
    terms: [
      [
        "Definition",
        "Svelte compiles components into JavaScript that updates the interface.",
      ],
      ["Related concept", "A component combines markup, behavior, and styles."],
      [
        "Application",
        "Reactive state is data whose changes are reflected in the view.",
      ],
    ],
    explanation: [
      "Derived state should be calculated from its inputs instead of being manually synchronized in several places. Use events and component inputs to keep responsibilities clear. State the Svelte version when prompting AI because reactive syntax differs between older component conventions and newer runes-based code.",
      "When working with Svelte, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>{count}</button>",
    mistake:
      "Copying reactive syntax from a different project version without checking it.",
  },
  fastapi: {
    terms: [
      ["Definition", "FastAPI is a Python framework for HTTP APIs."],
      ["Related concept", "A path operation handles a method and URL."],
      [
        "Application",
        "Request models describe and validate incoming data, while response models can constrain outgoing data.",
      ],
    ],
    explanation: [
      "Use clear input models and appropriate HTTP status codes. Async handlers help with asynchronous I/O but do not make blocking work automatically safe. When asking AI for an endpoint, include the expected request, successful response, validation failures, and authentication rules.",
      "When working with FastAPI, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'from fastapi import FastAPI\napp = FastAPI()\n@app.get("/health")\ndef health():\n    return {"ok": True}',
    mistake: "Assuming async def makes a blocking library call nonblocking.",
  },
  django: {
    terms: [
      [
        "Definition",
        "Django is a Python web framework with an ORM, routing, templates, and administration tools.",
      ],
      ["Related concept", "A model describes persisted data."],
      [
        "Application",
        "A migration records how the database schema changes over time.",
      ],
    ],
    explanation: [
      "Changing a model file alone does not update every database. Generate and review migrations, then apply them in the correct environment. Ask AI to consider existing rows and rollback implications when adding required fields or constraints, rather than only producing a new model definition.",
      "When working with Django, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "python manage.py makemigrations\npython manage.py migrate",
    mistake: "Adding a required field without a plan for existing records.",
  },
  flask: {
    terms: [
      ["Definition", "Flask is a small Python web framework."],
      ["Related concept", "A route connects a URL to a view function."],
      [
        "Application",
        "Request data is external input and needs validation before it is used by application logic or storage.",
      ],
    ],
    explanation: [
      "Separate route handling from substantial business behavior. Configuration should come from the environment rather than embedded secrets. When requesting Flask code from AI, specify the request shape, failure responses, persistence requirements, and how the application is started outside a development server.",
      "When working with Flask, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'from flask import Flask\napp = Flask(__name__)\n@app.get("/health")\ndef health():\n    return {"ok": True}',
    mistake:
      "Treating the development server as the production serving strategy.",
  },
  graphql: {
    terms: [
      [
        "Definition",
        "GraphQL defines a typed API schema and lets clients select fields from it.",
      ],
      [
        "Related concept",
        "A query reads data, a mutation requests a change, and a resolver supplies a field value.",
      ],
      ["Application", "Check inputs and expected outputs."],
    ],
    explanation: [
      "Selecting fewer fields does not automatically make a request cheap. Nested resolvers can trigger many database operations. When asking AI for a schema, describe authorization and pagination at field boundaries, and include the client query that the schema should support.",
      "When working with GraphQL, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'query {\n  product(id: "42") {\n    name\n    price\n  }\n}',
    mistake:
      "Assuming schema types replace authorization checks inside resolvers.",
  },
  rest: {
    terms: [
      [
        "Definition",
        "A resource is an entity exposed through an API, such as a product.",
      ],
      [
        "Related concept",
        "HTTP methods express operations: GET retrieves a representation, while POST commonly creates or processes data.",
      ],
      ["Application", "Status codes communicate outcomes."],
    ],
    explanation: [
      "Choose stable resource names and predictable error responses. Retries require care: repeated operations can create duplicates unless the operation is idempotent or uses an idempotency key. Give AI concrete request and response examples, authorization rules, and pagination expectations when designing an API.",
      "When working with REST APIs, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'GET /products/42\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{"id":42,"name":"Notebook"}',
    mistake: "Returning success status codes for every error response.",
  },
  prisma: {
    terms: [
      ["Definition", "Prisma provides database tooling and a typed client."],
      ["Related concept", "Its schema describes models and relationships."],
      [
        "Application",
        "The generated client gives application code a structured interface for database operations.",
      ],
    ],
    explanation: [
      "Review migrations rather than assuming generated SQL is always suitable for existing production data. Select only required fields and keep database credentials on the server. When asking AI for a Prisma query, provide the actual schema and explain the expected relationship cardinality and transaction requirements.",
      "When working with Prisma, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "const products = await prisma.product.findMany({\n  where: { available: true },\n  select: { id: true, name: true }\n});",
    mistake: "Sending the database client or credentials into browser code.",
  },
  jest: {
    terms: [
      ["Definition", "Jest is a JavaScript testing framework."],
      ["Related concept", "An assertion checks an expected result."],
      [
        "Application",
        "A mock replaces a dependency so a test can control behavior without calling a real external system.",
      ],
    ],
    explanation: [
      "Test observable behavior, including failure paths, rather than private implementation details. Reset shared mocks to avoid order-dependent results. When asking AI for tests, describe the behavior that must remain correct and the dependencies that must never make real network or paid-provider requests.",
      "When working with Jest, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'test("adds prices", () => {\n  expect(10 + 20).toBe(30);\n});',
    mistake:
      "Testing only the happy path or mocking away the behavior under test.",
  },
  vitest: {
    terms: [
      [
        "Definition",
        "Vitest is a testing framework commonly used with Vite projects.",
      ],
      [
        "Related concept",
        "A test groups an expected behavior; an assertion evaluates the result.",
      ],
      [
        "Application",
        "Test doubles let you control dependencies, clocks, or failures.",
      ],
    ],
    explanation: [
      "Keep unit tests focused and use integration tests where several components must cooperate. Await asynchronous work instead of assuming an arbitrary delay is sufficient. Ask AI for cases covering invalid input, rejection, and cleanup, with explicit restrictions on live network requests.",
      "When working with Vitest, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'import { test, expect } from "vitest";\ntest("normalizes email", () => {\n  expect("A@EXAMPLE.COM".toLowerCase()).toBe("a@example.com");\n});',
    mistake:
      "Using fixed sleeps where a test can wait for a specific state or promise.",
  },
  playwright: {
    terms: [
      ["Definition", "Playwright automates browsers for end-to-end tests."],
      ["Related concept", "A locator identifies a page element."],
      [
        "Application",
        "An assertion checks visible behavior, such as navigation, content, or whether a control becomes enabled.",
      ],
    ],
    explanation: [
      "Prefer accessible roles and labels over brittle selectors based on incidental markup. Use isolated test data and avoid changing real user accounts. When asking AI for a browser test, give the user journey, expected screen states, and which actions or providers must be mocked.",
      "When working with Playwright, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'await page.getByLabel("Email").fill("test@example.com");\nawait page.getByRole("button", { name: "Log in" }).click();',
    mistake:
      "Adding long sleeps instead of waiting for an observable page state.",
  },
  kubernetes: {
    terms: [
      [
        "Definition",
        "Kubernetes manages container workloads through declared desired state.",
      ],
      ["Related concept", "A Pod runs one or more closely related containers."],
      [
        "Application",
        "A Deployment manages replica updates, while a Service provides stable access to selected Pods.",
      ],
    ],
    explanation: [
      "Readiness checks determine whether traffic should reach a workload; liveness checks can trigger restarts. Persistent data needs a deliberate storage plan. When requesting manifests from AI, describe resource needs, health endpoints, configuration, and deployment constraints instead of accepting default permissions or unlimited resource use.",
      "When working with Kubernetes, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: checkout\nspec:\n  replicas: 2",
    mistake:
      "Assuming a running container is automatically ready to receive traffic.",
  },
  "github-actions": {
    terms: [
      [
        "Definition",
        "GitHub Actions runs workflows in response to repository events.",
      ],
      [
        "Related concept",
        "A workflow contains jobs, jobs run on runners, and steps execute commands or reusable actions.",
      ],
      [
        "Application",
        "Secrets provide protected configuration to authorized jobs.",
      ],
    ],
    explanation: [
      "Use CI to verify changes consistently before merging. Give workflows only the permissions they need and avoid exposing credentials to untrusted code. When asking AI for a workflow, specify the runtime, package manager, exact verification commands, triggers, and whether publishing is authorized.",
      "When working with GitHub Actions, begin with a small example and follow the input through each operation to its output. Identify the assumptions that the example makes about configuration, data, and dependencies. Then change one condition and predict what should happen before checking the result. This makes errors easier to locate and helps you explain why a solution works.",
      "For an AI-assisted task, include the relevant existing code, the desired behavior, and the constraints that must be preserved. Ask for a focused change with a way to verify it. Read generated commands and examples before running them, and distinguish an explanation from evidence that a test actually passed.",
    ],
    code: 'name: Checks\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo "Configure checkout and runtime before tests"',
    mistake:
      "Automatically deploying or publishing when only validation was requested.",
  },
};
