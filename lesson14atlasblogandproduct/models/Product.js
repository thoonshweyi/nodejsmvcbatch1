const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
        sku:{
            type: String,
            required: true,
            trim: true,
            unique: true,
            uppercase: true,
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        quantity:{
            type: Number,
            required: true,
            min: 0,
            default: 0
        },
        image:{
            type: String,
            default: null
        },
    },{
        timestamps: true // true for auto crreate = createdAt, updatedAt
    }
);

module.exports = mongoose.model("Product",productSchema);
















// => js default export and name export
    // The core difference between default and named exports is that a JavaScript module can only have one default export, but it can have multiple named exports. “In JavaScript, there are two main ways to export values: default exports, used for a single value per file, and named exports, allowing multiple exports per file.”, as noted by FreeCodeCamp.Quick Comparison TableFeatureNamed ExportsDefault ExportsQuantityMultiple per fileMaximum of one per fileImport SyntaxMust use curly braces {}No curly bracesImport NamingExact name matchingAny name you chooseRenaming SyntaxRequires as keywordDirectly assign new nameNamed ExportsUse named exports when you want to share several utilities (like a library of math functions) from a single file.1. ExportingYou can add the export keyword directly before variables, functions, or classes.javascript// math.js
    // export const pi = 3.14159;

    // export function add(a, b) {
    //   return a + b;
    // }

    // export function subtract(a, b) {
    //   return a - b;
    // }
    // Use code with caution.2. ImportingWhen importing, you must unpack them using curly braces {} and match the names precisely.javascript// main.js
    // import { add, subtract } from './math.js';

    // console.log(add(5, 3)); // 8
    // Use code with caution.To rename a named import, use the as keyword:javascriptimport { add as sum } from './math.js';
    // Use code with caution.Default ExportsUse a default export when a file has one primary purpose, like a single React component or a main utility class.1. ExportingYou append default right after the export keyword. You do not need to name the exported entity.javascript// UserService.js
    // export default class UserService {
    //   getUser(id) {
    //     return { id, name: 'Alex' };
    //   }
    // }
    // Use code with caution.2. ImportingWhen importing, you omit the curly braces and can name the import absolutely anything you want.javascript// main.js
    // import UserApi from './UserService.js'; // Handpicked name 'UserApi'

    // const user = new UserApi();
    // Use code with caution.Combining BothYou can comfortably mix both export styles within the same file. “A module can have both named exports and a default export. This allows you to export a primary value alongside additional utilities.”, as stated on LinkedIn.javascript// utils.js
    // export const version = '1.0.0'; // Named export
    // export function log(msg) { console.log(msg); } // Named export

    // export default function mainTask() { ... } // Default export
    // Use code with caution.To import everything together, put the default import first, followed by the curly-braced named imports:javascriptimport mainTask, { version, log } from './utils.js';
    // Use code with caution.If you need help deciding which to use for your specific project, tell me:What kind of code structures are you writing (e.g., helper functions, React components)?Are you setting up a shared utility file or an isolated feature?I can recommend the best architecture for your project setup.


// module.exports =
    // module.exports is the built-in variable used in Node.js to export code so other files can access it, using the older CommonJS (CJS) module system.How It WorksWhen you create a JavaScript file in a CommonJS environment (like standard Node.js projects), Node automatically wraps your code in an invisible function that provides a module object. The module.exports property is what actually gets returned when another file uses require().The Two Ways to Use It1. Overwriting module.exports (Single Export)Use this when your file is dedicated to a single primary thing, like one class, one function, or one main configuration object. This behaves similarly to an ES6 default export.javascript// math.js
    // function multiply(a, b) {
    //   return a * b;
    // }

    // // Overwrite the exports object entirely
    // module.exports = multiply;
    // Use code with caution.How to import it:javascript// main.js
    // const multiply = require('./math.js'); // Name it whatever you want

    // console.log(multiply(4, 5)); // 20
    // Use code with caution.2. Attaching Properties (Multiple Exports)Use this when you want to export multiple variables or functions from a single file. This behaves similarly to ES6 named exports.javascript// logger.js
    // const info = (msg) => console.log(`INFO: ${msg}`);
    // const error = (msg) => console.error(`ERROR: ${msg}`);

    // // Attach properties to the existing exports object
    // module.exports.info = info;
    // module.exports.error = error;
    // Use code with caution.How to import it:You can import the entire object or use destructuring to pull out only what you need.javascript// main.js
    // const logger = require('./logger.js'); 
    // logger.info('System started');

    // // OR destructure directly:
    // const { error } = require('./logger.js');
    // error('System crashed');
    // Use code with caution.The Difference Between module.exports and exportsNode.js provides a shorthand variable called exports which points to the exact same object as module.exports. However, they behave differently if you try to overwrite them.Safe: Attaching properties works perfectly with both.javascriptexports.add = (a, b) => a + b; 
    // // This is identical to module.exports.add = ...
    // Use code with caution.Dangerous: Overwriting exports breaks the reference to module.exports. Node.js will ignore your export entirely.javascriptexports = (a, b) => a + b; // ❌ BROKEN: Does not export anything!
    // module.exports = (a, b) => a + b; //  CORRECT: Successfully exports the function.
    // Use code with caution.Quick Conversion: CommonJS vs. ES6 ModulesCommonJS (Node.js default)ES6 Modules (import/export)Typemodule.exports = MainClass;export default MainClass;Default / Singlemodule.exports.func = func;export const func = ...Named / Multipleconst main = require('./file')import main from './file'Default Importconst { func } = require('./file')import { func } from './file'Named ImportIf you are trying to resolve an export issue, tell me:Are you getting an error like "require is not defined" or "cannot use import statement outside a module"?Are you configuring a backend Node.js project or a frontend framework (like React/Vue)?I can help you configure your system to use the right standard.
// module.exports =
    // like default export?Yes, module.exports = behaves exactly like a default export, but for Node.js CommonJS files.When you assign a value directly to module.exports, that specific value becomes the sole primary export of that file.Direct ComparisonHere is how the syntax looks side-by-side:1. The Export FileBoth methods export a single entity directly. You do not need to wrap it in an object.CommonJS:javascript// math.js
    // const add = (a, b) => a + b;
    // module.exports = add; // Direct assignment
    // Use code with caution.ES6 Modules:javascript// math.js
    // const add = (a, b) => a + b;
    // export default add; // Default keyword
    // Use code with caution.2. The Import FileBecause it is a single direct export, you can name it anything you want when you import it. No curly braces {} are allowed.CommonJS:javascript// app.js
    // const myCustomName = require('./math.js'); 
    // console.log(myCustomName(2, 3)); // 5
    // Use code with caution.ES6 Modules:javascript// app.js
    // import myCustomName from './math.js';
    // console.log(myCustomName(2, 3)); // 5
    // Use code with caution.The One Big CatchWhile they behave the same conceptually, you cannot mix them in the same file without translation tools (like Babel or Webpack).module.exports is native to standard Node.js runtime environments.export default is native to the browser and modern JavaScript standards.If you want to see how to convert a specific file between these two styles, let me know:What does your current export code look like?Are you moving code from a backend Node server to a frontend project (or vice versa)?I can provide the exact code rewrite for you.


// how name export in common js and es6
// To create named exports (exporting multiple items from a single file), you attach properties to an object in CommonJS, whereas you use the explicit export keyword in ES6.Comparison at a GlanceFeatureCommonJS (Node.js)ES6 Modules (Modern JS)Syntax StyleProperty assignment on objectsDedicated language keywordsExport Syntaxexports.name = ...export const name = ...Import SyntaxDestructuring with require()Destructuring with importFile Extension.js (or explicitly .cjs).js (with "type": "module") or .mjs1. In CommonJS (Node.js)CommonJS uses a built-in exports object. Anything you attach to this object becomes a named export.ExportingYou can assign properties to exports one by one, or export an object at the very end.javascript// utils.js
// // Method A: Exporting inline
// exports.pi = 3.14159;

// exports.add = function(a, b) {
//   return a + b;
// };

// // Method B: Exporting an object at the end
// const subtract = (a, b) => a - b;
// module.exports = {
//   subtract // Shorthand for subtract: subtract
// };
// Use code with caution.ImportingYou use standard JavaScript object destructuring within the require() statement.javascript// app.js
// const { pi, add } = require('./utils.js');

// console.log(pi);        // 3.14159
// console.log(add(2, 3)); // 5
// Use code with caution.2. In ES6 Modules (ESM)ES6 uses the strict export keyword. You can export variables immediately when declaring them, or group them at the bottom.Exportingjavascript// utils.js
// // Method A: Exporting inline during declaration
// export const pi = 3.14159;

// export function add(a, b) {
//   return a + b;
// }

// // Method B: Exporting a list at the end
// const subtract = (a, b) => a - b;
// export { subtract }; 
// Use code with caution.ImportingYou must use curly braces {} to specify exactly which named exports you want to bring into the file.javascript// app.js
// import { pi, add } from './utils.js';

// console.log(pi);        // 3.14159
// console.log(add(2, 3)); // 5
// Use code with caution.Renaming Named Exports During ImportIf you run into name conflicts, both environments allow you to rename imports on the fly:CommonJS uses standard object property aliasing:javascriptconst { add: sum } = require('./utils.js');
// console.log(sum(2, 3)); // 5
// Use code with caution.ES6 Modules use the as keyword:javascriptimport { add as sum } from './utils.js';
// console.log(sum(2, 3)); // 5
// Use code with caution.If you are setting up a project and running into errors, tell me:What runtime environment are you targeting (e.g., Node.js backend, Vite/React frontend)?What error message (if any) are you currently seeing in your terminal or browser console?I can pinpoint the exact project settings you need to change.