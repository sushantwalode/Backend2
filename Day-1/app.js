const express = require("express")

const app = express() // jab bhi app server ko call karte ho to server create hota hai.

app.listen (3000)     // serevr ko listen karne ke liye port number dena hota hai. yaha pe 3000 port number diya hai. jab bhi hum server ko call karenge to server 3000 port pe listen karega. (serevr start karta hai.)


                    // // Day 84 Notes // //

// How to run script outside the browser? -> with the help of node.js(runtime environment for executing JavaScript code outside the browser).

// 2 What are the packages -> packages are reusable code that can be easily shared and used by other developers. They are collections of functions, classes, and other resources that can be easily imported and used in your own projects.(kisi or ne likha and use publicaly available kiya dusre developer ke liye kahakiya tha npm js ke website pe).

// 2.1 How to install package s -> we install other website code to our side
// 2.2 How to use packages ->there are also sub types 
// -> package.json --> jo js ka code hai vo konse packages pe depend karta hai vo sare ke sare likh diya jaye .
// -> node_modules --> jo packages aap install karte vo kahi na kahi aayega to vo kaha aata hai node module me.
// -> package-lock.json --> 

// 3.1 What are server -> 
// npm init -y --> means ham ek node js application create karne wale hai
// 3.2 Create server woth express
// 3.3 Program server to tresponse to users
// 3.4 Deploy server

// const catMe = require("cat-me");

 
// console.log(catMe());

// Day 84 Notes
// ## 1. How to Run Script Outside the Browser

// - Normally, JavaScript runs inside a browser.
// - To run JavaScript **outside the browser**, we use **Node.js**.
// - Node.js provides a runtime environment to execute JS on a computer/server.

// **Example:**

// ```bash
// node app.js

// ```
// ---

// ## 2. What Are Packages

// - **Packages** are reusable pieces of code written by other developers.
// - They help avoid writing everything from scratch.
// - Examples: `express`, `nodemon`, `mongoose`

// ---

// ## 3. How to Install Packages

// - Node.js uses **npm (Node Package Manager)**.
// - First initialize a project:

// ```bash
// npm init -y

// ```

// - Install a package:

// ```bash
// npm install express

// ```
// - Install as a development dependency:

// ```bash
// npm install nodemon --save-dev

// ```
// ---

// ## 4. How to Use Packages

// - Installed packages are used with `require()` or `import`.

// **Example:**

// ```jsx
// const express =require("express");

// ```

// - The package functionality can now be used in the file.

// ---

// ## 5. What Is a Server

// - A **server** is a program that:
//     - Listens for client requests
//     - Processes those requests
//     - Sends back responses
// - Servers usually run on a **port number** (e.g., 3000).

// ---

// ## 6. Create Server with Express (Basic Code)

// ### Step 1: Install Express

// ```bash
// npm install express

// ```
// ### Step 2: Basic Server Code

// ```jsx
// const express = require("express");
// const app = express();

// // server listen
// app.listen(3000,() => {
// console.log("Server started on port 3000");
// });

// ```
// ### Step 3: Run Server

// ```bash
// node index.js

// ```
// Displaying Day 84 Notes.md.

