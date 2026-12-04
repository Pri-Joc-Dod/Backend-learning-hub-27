/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

/*
this is a very weird Situation and I don't what to say 
,but The good news is that I can make a multiple line comment. 
*/ 
// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";


// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerlevel = 10;
console.log(typeof hungerlevel);

let isHungry = true;
console.log(typeof isHungry);

let deleveryaddress = "Egypt somewhere";
console.log(typeof deleveryaddress);


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let what_kaild_sent = "85";
let num = Number(what_kaild_sent) + 15 + Number(true);
console.log(num);


// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalbill = num;
let minutesWaiting = 45 + 15;
let useless;
if (minutesWaiting % 2 === 0)
     useless = "even";
else
    useless = "odd";
console.log(useless);


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let guess = 2 + 3 * 4 - 1; // = 13
let guess2 = (2 + 3) * (4 - 1); // = 15
console.log(guess);
console.log(guess2);



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
let ispizzahot = true;
if (ispizzahot && hungerlevel > 7)
    console.log("Open the door and sprint");
else if (hungerlevel <= 7 && hungerlevel >= 5)
    console.log("Walk u have dignity");
else
    console.log("Order sushi next time");


// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
let expression = hungerlevel > 7; // the var "expression" is an expression that evaluates to true or false
if (expression) { console.log("he's starving to death") } // a statment is a piece of code that does something but does not return a value


// ==========================================
// 8️⃣ Strings
// ==========================================
let s = pizzaFlavor.toUpperCase();
console.log(s);
 let s2 = pizzaFlavor.length;
console.log(s2);
let s3 = pizzaFlavor.includes("pepper");
console.log(s3);



// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`${ studentName } is starving and wants ${ pizzaFlavor } pizza! and has already waited ${ minutesWaiting } minutes! and paid ${ totalbill } for it!`);



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

const pizzaToppings = ["pepperoni", "mushrooms", "onions", "sausage", "bacon"];
const pizzaOrder = { customer: "Ahmed", Flavor: "pepperoni", isDelivered: false }
pizzaOrder.isDelivered = true;



// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

// this calculates the total bill including tip

function calculateTotal(price, tip) { return price + tip; }
const calculateTotalArrow = (price, tip) => price + tip;

let calculatedTotal = calculateTotal(85, 16);
let calculatedTotalArrow = calculateTotalArrow(85, 16);
let areTheyEqual
if (calculatedTotal === calculatedTotalArrow) { areTheyEqual = "yep, they are" }
else { areTheyEqual = "nope, they aren't" }
console.log(`Are the functions equal? ${areTheyEqual}`)



// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let names = ["Ahmed", "Sara", "Mona", "Tarek"];
for (let i = 0; i < names.length; i++) {
    console.log(`Delivering to ${names[i]}`);
    if (names[i] === "Ahmed")
    { break; }
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

//Done 
/*
and done
*/


// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
