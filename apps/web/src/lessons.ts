import { additionalLessons } from "./additionalLessons";
export const lessons = [
  {
    id: "html",
    name: "HTML",
    subtitle: "Document structure and semantic elements",
    question: "What makes a page understandable without its styling?",
    text: "HTML describes meaning. A header introduces, main holds the unique content, and a button represents an action. Semantic elements help browsers and assistive technology understand your page.",
    check: "Which element belongs around the unique content of a page?",
    options: ["main", "div", "header"],
    answer: 0,
    feedback:
      "main identifies the dominant content. A div has no inherent meaning; a header introduces a section.",
    takeaway: "Choose elements by purpose before you think about appearance.",
    ref: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
  },
  {
    id: "css",
    name: "CSS",
    subtitle: "Selectors, spacing, and the box model",
    question: "Why is a box wider than its content?",
    text: "The box model wraps content with padding, a border, and margin. With content-box sizing, padding and borders add to the declared width. Margin separates the box from its neighbors.",
    check:
      "A 200px content box with 20px padding on each side is how wide, ignoring borders?",
    options: ["200px", "220px", "240px"],
    answer: 2,
    feedback:
      "Padding adds 40px in total, so the rendered box is 240px wide. border-box includes padding in the declared width.",
    takeaway:
      "Use box-sizing: border-box when you want predictable layout dimensions.",
    ref: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
  },
  {
    id: "javascript",
    name: "JavaScript",
    subtitle: "Values, functions, and array transformations",
    question: "How do you transform a list without changing the original?",
    text: "map creates a new array by transforming every item. filter creates a new array containing only items that pass a condition. These operations are useful for preparing data for a screen.",
    check: "What does [1, 2, 3].map(n => n * 2) return?",
    options: ["[1, 2, 3]", "[2, 4, 6]", "6"],
    answer: 1,
    feedback:
      "map applies the function to each item and returns a new array. It does not sum the values.",
    takeaway:
      "Keep transformations small and combine them to express your intent.",
    ref: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
  },
  {
    id: "typescript",
    name: "TypeScript",
    subtitle: "Type annotations, inference, and runtime validation",
    question: "Can a function reject the wrong kind of input before it runs?",
    text: "TypeScript checks your JavaScript using types. A number parameter expresses a contract. The compiler can flag a string argument, but types are erased at runtime, so external data still needs validation.",
    check: "Does a TypeScript type validate an HTTP response at runtime?",
    options: ["Always", "Only in React", "No, use runtime validation"],
    answer: 2,
    feedback:
      "Type annotations are erased. Validate external data with a runtime schema such as Zod.",
    takeaway:
      "Use types for your own code and runtime schemas at system boundaries.",
    ref: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
  },
  {
    id: "react",
    name: "React",
    subtitle: "Components, props, state, and rendering",
    question: "What causes a counter on a page to update?",
    text: "A component describes UI for its current props and state. Calling a state setter schedules another render. React compares the resulting UI and updates the DOM where needed.",
    check: "What does calling a state setter do?",
    options: [
      "Schedules a render",
      "Reloads the browser",
      "Directly edits every DOM node",
    ],
    answer: 0,
    feedback:
      "A state update schedules a render. React then reconciles the resulting element tree with the current UI.",
    takeaway:
      "Derive your view from state instead of manually synchronizing DOM elements.",
    ref: "https://react.dev/learn/state-a-components-memory",
  },
  {
    id: "node",
    name: "Node.js",
    subtitle: "Runtime, event loop, and asynchronous I/O",
    question: "Why can a timer run after the next line of code?",
    text: "Node runs JavaScript callbacks on an event loop. Synchronous work finishes first. Promise microtasks run before timer callbacks. A zero millisecond timer is eligible soon, not an instruction to run immediately.",
    check: "For log A, setTimeout(log B, 0), log C, what is the order?",
    options: ["A B C", "A C B", "B A C"],
    answer: 1,
    feedback:
      "The synchronous logs A and C run first. The timer callback runs in a later event-loop phase.",
    takeaway: "Avoid blocking synchronous work in request handlers.",
    ref: "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
  },
  {
    id: "express",
    name: "Express",
    subtitle: "Routes, middleware, and the request lifecycle",
    question: "What happens if middleware never calls next?",
    text: "Express processes matching middleware in registration order. A middleware can send a response or call next to continue. If it does neither, the request remains open until it times out.",
    check: "What should middleware do to continue the pipeline?",
    options: ["return true", "next()", "res.end()"],
    answer: 1,
    feedback:
      "next passes control onward. res.end finishes the response instead.",
    takeaway:
      "Put parsing and authentication before the routes that depend on them.",
    ref: "https://expressjs.com/en/guide/using-middleware.html",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    subtitle: "Documents, filters, and indexes",
    question: "How do you retrieve just the documents you need?",
    text: "MongoDB stores documents in collections. A filter selects matching documents. Operators such as $gte express comparisons. Indexes help avoid examining every document for common queries.",
    check: "What does {price: {$gte: 20}} match?",
    options: ["Prices below 20", "Only price 20", "Prices at least 20"],
    answer: 2,
    feedback: "$gte means greater than or equal to. Both 20 and 25 match.",
    takeaway:
      "Design queries around real access patterns, then add suitable indexes.",
    ref: "https://www.mongodb.com/docs/manual/tutorial/query-documents/",
  },
  {
    id: "python",
    name: "Python",
    subtitle: "Names, iteration, and mutable objects",
    question: "What happens when two names refer to the same list?",
    text: "Python names reference objects. Assigning a list to another name does not copy it. Mutating that list through either name is visible through both. list.copy creates a shallow copy.",
    check: "After b = a; b.append(3), does list a change?",
    options: [
      "Yes, they reference the same list",
      "No, assignment copies lists",
      "Only in a loop",
    ],
    answer: 0,
    feedback:
      "Both names refer to the same mutable object. Use a.copy() to create a separate outer list.",
    takeaway: "Know whether you are sharing an object or copying it.",
    ref: "https://docs.python.org/3/tutorial/datastructures.html",
  },
  ...additionalLessons,
];
