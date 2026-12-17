import { additionalDetails } from "./additionalLessons";
export type LessonDetails = {
  terms: [string, string][];
  explanation: string[];
  code: string;
  mistake: string;
};
export const lessonDetails: Record<string, LessonDetails> = {
  html: {
    terms: [
      [
        "Element",
        "A named part of a document, usually made of an opening tag, content, and a closing tag. Some elements, such as img, do not wrap content.",
      ],
      [
        "Attribute",
        "Extra information on an element. An href gives a link its destination; alt describes an image when it cannot be seen.",
      ],
      [
        "DOM",
        "The Document Object Model is the tree the browser builds from HTML. JavaScript can read and update this tree.",
      ],
    ],
    explanation: [
      "HTML stands for HyperText Markup Language. It describes content and relationships, rather than instructions to execute. A document normally declares its language, gives metadata and a title in head, and puts visible content in body. The browser parses the markup into a tree, then CSS controls its appearance.",
      "Semantic elements describe purpose: nav contains navigation, main identifies the main content, and article is a self-contained piece of content. Headings describe the content hierarchy, not the desired font size. A real button supports keyboard interaction automatically; a styled div needs extra behavior and accessibility work.",
      "Forms connect labels to controls using matching for and id attributes. Use buttons for actions and links for navigation. Meaningful elements, descriptive text, and a logical heading order make a page easier to navigate with a keyboard or screen reader.",
    ],
    code: '<main>\n  <h1>Project tasks</h1>\n  <label for="task">Task name</label>\n  <input id="task" name="task" />\n  <button type="button">Add task</button>\n</main>',
    mistake:
      "Choosing a heading because it looks large, or using a div as a button. Choose the meaning first and style it with CSS.",
  },
  css: {
    terms: [
      [
        "Selector",
        "A pattern that chooses which elements a CSS rule applies to, such as .panel for elements with a class.",
      ],
      [
        "Cascade",
        "The rules the browser uses to resolve competing declarations. Origin, importance, specificity, and source order affect the result.",
      ],
      [
        "Box model",
        "An element has content, padding inside its border, the border itself, and margin outside it.",
      ],
    ],
    explanation: [
      "CSS stands for Cascading Style Sheets. A rule pairs a selector with declarations: each declaration sets a property to a value. Some properties, such as text color, are inherited by descendants; others, such as padding, are not. Reusable classes let multiple elements share the same appearance.",
      "With content-box, width describes only content. Padding and borders increase the rendered width. With border-box, the declared width includes those inner layers. Margin remains outside either model. The exercise below isolates padding so you can observe how it changes a content box.",
      "Flexbox lays out items along a main axis and a cross axis. Grid defines rows and columns. Use these layout tools and gap for alignment instead of manually positioning every element. Media queries adapt the same content to available space; they should preserve access to controls.",
    ],
    code: ".panel {\n  box-sizing: border-box;\n  width: 280px;\n  padding: 20px;\n  border: 1px solid #aaa;\n}\n.row { display: flex; gap: 12px; }",
    mistake:
      "Adding fixed widths without accounting for padding and narrow screens. Check the computed box size and allow content to wrap.",
  },
  javascript: {
    terms: [
      [
        "Value and variable",
        "A value is data such as a number, string, or object. A variable is a name that refers to a value.",
      ],
      [
        "Function",
        "A reusable operation that accepts inputs and may return a result. A callback is a function passed to another operation.",
      ],
      [
        "Array",
        "An ordered collection of values. Array methods provide common transformations without writing the loop yourself.",
      ],
    ],
    explanation: [
      "JavaScript supplies behavior in browsers and also runs in server environments. const prevents reassigning a variable; it does not make an object immutable. Objects and arrays can still be changed through that reference. Prefer clear names and small functions so the flow of data is easy to follow.",
      "map calls a callback for each item and builds a new array of returned values. filter keeps items for which its callback returns a truthy value. Neither method automatically deep-copies the objects inside the array. Mutating an object in the callback can still affect the original data.",
      "Events and asynchronous operations add another part of the language. An event handler runs when an event occurs. A Promise represents a future outcome, and await pauses an async function until that outcome is available. Errors can be handled using try/catch.",
    ],
    code: "const prices = [10, 20, 30];\nconst doubled = prices.map(price => price * 2);\nconst expensive = prices.filter(price => price >= 20);\n// doubled: [20, 40, 60]\n// expensive: [20, 30]",
    mistake:
      "Forgetting to return from a callback written with braces. map(n => { n * 2 }) returns undefined for every item.",
  },
  typescript: {
    terms: [
      [
        "Type",
        "A description of the values a variable, parameter, or result is expected to contain.",
      ],
      [
        "Inference",
        "The compiler can work out many types from initial values and how expressions are used.",
      ],
      [
        "Union and narrowing",
        "A union allows several types. Checking a value, for example with typeof, narrows the possibilities in that branch.",
      ],
    ],
    explanation: [
      "TypeScript extends JavaScript with a static type system. Static checking happens before execution. An annotation such as number on a parameter lets the compiler flag a call with the wrong kind of argument. TypeScript compiles to JavaScript, so it uses the same runtime behavior as the resulting JavaScript.",
      "Object types describe required properties. Optional properties may be absent, so code must handle undefined. A union such as string | null makes that uncertainty explicit. Prefer narrowing to forcing a value into a type with a type assertion: an assertion changes what the compiler believes, not the actual value.",
      "External input remains untrusted at runtime. A server might return a malformed response even when your interface looks correct. Validate JSON, form input, and environment values with runtime checks or schemas before using them. Types then help keep validated values consistent through the rest of the program.",
    ],
    code: 'type Product = { name: string; price: number };\nfunction total(product: Product, quantity: number) {\n  return product.price * quantity;\n}\ntotal({ name: "Notebook", price: 10 }, 2);',
    mistake:
      "Treating a type assertion as validation. Casting unknown JSON to Product does not prove it contains a numeric price.",
  },
  react: {
    terms: [
      [
        "Component",
        "A reusable function that describes part of the user interface using JSX.",
      ],
      [
        "Props",
        "Inputs passed from a parent component. A component should treat its props as read-only.",
      ],
      [
        "State",
        "Component-owned memory that persists between renders. A setter schedules an update using the new state.",
      ],
    ],
    explanation: [
      "React describes a screen as a function of data. JSX looks like markup but is used inside JavaScript to create elements. A component can combine smaller components, pass them props, and display different content depending on values. Keeping related state near the UI that uses it helps keep components understandable.",
      "When state changes, React renders the component again and reconciles the new result with the previous tree. Rendering should calculate UI, not perform unrelated side effects. The counter below demonstrates how the same component produces a different displayed value when its state changes.",
      "Each render sees a snapshot of state. When the next value depends on the previous value, a functional setter such as setCount(previous => previous + 1) avoids relying on a stale snapshot. Lists need stable keys so React can identify items as they move or change. Effects synchronize with external systems and should clean up subscriptions.",
    ],
    code: "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(n => n + 1)}>\n      Count: {count}\n    </button>\n  );\n}",
    mistake:
      "Mutating state directly. Changing an array or object in place does not provide React with a new state value; create a new value and use the setter.",
  },
  node: {
    terms: [
      [
        "Runtime",
        "The environment that executes JavaScript and provides APIs such as files, networking, and processes.",
      ],
      [
        "Event loop",
        "The mechanism that schedules callbacks after current synchronous work completes.",
      ],
      [
        "Nonblocking I/O",
        "An operation can wait for a file or network response without holding up the JavaScript thread with synchronous waiting.",
      ],
    ],
    explanation: [
      "Node.js runs JavaScript outside the browser. It provides modules for HTTP servers, files, paths, streams, and child processes. Browser-only globals such as document are not available. Packages can use ES modules with import/export, while older packages may use CommonJS require.",
      "Synchronous code runs to completion before another callback takes over. In the example below A and C run first, even though the timer was registered between them. setTimeout with zero delay means the callback becomes eligible later, not that it interrupts the current function. Promise microtasks are handled before eligible timers in this simple example.",
      "Asynchronous I/O helps a server handle other requests while waiting for work. It does not make expensive JavaScript calculations run in parallel. Large synchronous loops can block other requests; substantial CPU work may need worker threads or a separate process. Always handle rejected promises and errors from external operations.",
    ],
    code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");\n// A, C, B in this example',
    mistake:
      "Assuming async makes every operation nonblocking. An expensive loop inside an async function still blocks the JavaScript thread.",
  },
  express: {
    terms: [
      [
        "Route",
        "A handler selected by HTTP method and path, such as GET /products.",
      ],
      [
        "Middleware",
        "A function that can inspect or update a request, end a response, or pass control to the next handler.",
      ],
      [
        "Request and response",
        "req contains incoming data such as parameters and headers. res controls the outgoing status, headers, and body.",
      ],
    ],
    explanation: [
      "Express is a small routing and middleware framework for Node.js. A request passes through matching handlers in registration order. Common middleware parses JSON, records request information, checks authentication, or validates input. Put shared checks before routes that require them.",
      "A middleware must either finish the response or call next. Calling next continues the matching chain. Sending a response stops the normal flow for that handler, so return afterward if more code would otherwise run. Calling neither leaves the client waiting. The exercise shows these three outcomes.",
      "HTTP status codes communicate results: 200 indicates success, 400 invalid input, 401 missing or invalid authentication, and 404 a missing resource. Keep request validation and business rules separate. Central error-handling middleware provides consistent errors without leaking credentials or internal implementation details.",
    ],
    code: 'app.use(express.json());\napp.use((req, res, next) => {\n  if (!req.headers.authorization) {\n    return res.status(401).json({ error: "Login required" });\n  }\n  next();\n});\napp.get("/products", (_req, res) => res.json([]));',
    mistake:
      "Sending a response and then continuing to another response-writing handler. A request should have one final response.",
  },
  mongodb: {
    terms: [
      [
        "Document",
        "A record of field/value pairs, similar to a JavaScript object, stored using BSON.",
      ],
      [
        "Collection",
        "A group of related documents, such as products or users. Documents can contain arrays and nested objects.",
      ],
      [
        "Index",
        "An additional lookup structure that can speed up suitable queries, at the cost of storage and write work.",
      ],
    ],
    explanation: [
      "MongoDB is a document database. Each document has an _id, and fields can contain strings, numbers, nested objects, arrays, and other supported values. A flexible document shape does not remove the need for validation: applications should still define the structure they expect and handle missing fields.",
      "A query filter describes which documents match. Equality matches a specific value; comparison operators such as $gte and $lt express ranges. Multiple fields in a filter normally combine with AND. Projection chooses returned fields, and sorting chooses result order. The exercise below filters a small in-memory collection for teaching purposes.",
      "Indexes should follow actual query patterns. An index on a frequently filtered field can reduce scanning, while a unique index can prevent duplicate values. Pagination and sensible result limits keep queries manageable. Mongoose adds application schemas and models, but the database remains responsible for stored records and indexes.",
    ],
    code: "db.products.find({\n  price: { $gte: 20 },\n  available: true\n}).sort({ price: 1 });\n// Match available products costing at least 20",
    mistake:
      "Assuming an application schema alone prevents duplicate values. Use an appropriate database unique index and handle duplicate-key errors.",
  },
  python: {
    terms: [
      [
        "Name and reference",
        "A Python variable name refers to an object. Assignment binds a name; it does not automatically copy the object.",
      ],
      [
        "Mutable object",
        "An object whose contents can change. Lists and dictionaries are mutable; strings and tuples are immutable.",
      ],
      [
        "Iteration",
        "Processing items in sequence, usually with a for loop or a comprehension.",
      ],
    ],
    explanation: [
      "Python uses indentation to group statements. A function is defined with def, and a for loop visits items from an iterable such as a list or range. Clear data structures and short operations often express a transformation more directly than manually managing positions.",
      "Names can refer to the same mutable list. After b = a, appending through b changes the object visible through a too. Using a.copy() creates a new outer list. It is a shallow copy: nested mutable objects inside it are still shared. The interactive model below makes the difference visible.",
      "A comprehension builds a new collection from an iterable and can include a condition. Choose it when the transformation is short and readable. Avoid adding or removing items from the same list while iterating over it; iterate over a copy or produce a new result instead.",
    ],
    code: "values = [1, 2]\nshared = values\nseparate = values.copy()\nshared.append(3)\n# values is [1, 2, 3]; separate is [1, 2]\ndoubled = [value * 2 for value in values]",
    mistake:
      "Assuming a shallow copy also copies nested lists. The outer list is independent, but its nested objects may still be shared.",
  },
  ...additionalDetails,
};
