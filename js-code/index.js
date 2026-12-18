let myBestFood = "Rice & Beans";

console.log(myBestFood);
console.log(myBestFood);
console.log(myBestFood);
console.log(myBestFood);
console.log(myBestFood);
console.log(myBestFood);
console.log(myBestFood);
console.log(myBestFood);

myBestFood = "beans";

console.log(myBestFood);
console.log(myBestFood);

const myName = "Abdulkabir Musa"; // String
const studentId = 30062077; // Number
// true or false

const hasStudentId = true;

// undefined
let bucket;

console.log(bucket); // undefined

bucket = "Garri";

console.log(bucket); // Garri

// Null
let user = null;

"10" == 10; // true
"10" === 10; // false

// Arithemetic Operators
const addition = 100 + 20;
const subtraction = 100 - 20;
const division = 100 / 20;
const multiplication = 100 * 20;
const remainder = 100 % 20;
const expo = 4 ** 2;

20 - 4 + 5; // 21
20 - (4 + 5); // 11

// Comparison Operators
10 === 10; // true
"10" === 10; // false

10 !== 10; // false
"10" !== 10; // true

10 == 10; // true
"10" == 10; // true

10 != 10; // false
"10" != 10; // false

100 > 10; // true
200 < 201; // true
200 >= 200; // true
1000 <= 1100; //true

// Logical Operators
!true; // false
!false; // true

// Truthy/Falsy Values
Boolean(""); // false
Boolean("G"); // true

10 && 18; // 18
16 && 0; // 16
10 || 18; // 10
0 || 16; // 16

null ?? 30; // 30
undefined ?? "Abdulkabir"; // Abdulkabir
"" ?? 10; // ""

let breakfast;

breakfast = "Pap and Moimoi";

console.log("================== CONTROL FLOW ===================");
// Control Flow
const isAStudent = true;

if (isAStudent) {
  console.log("I'm a student 🧑‍🎓");
} else {
  console.log("I'm not a student 👵");
}

const hasdriverlicense = false;

if (hasdriverlicense) {
  console.log("i have driver license");
} else {
  console.log("i dont have driver license");
}

/////////     LOOPS ///////

for (let x = 0; x <= 20; x = x + 1) {
  console.log("LOOPING:", x);
}

const studentScore = 35;

// if (studentScore >= 90) {
//   console.log("Grade A");
// } else if (studentScore >= 80) {
//   console.log("Grade B");
// } else if (studentScore >= 70) {
//   console.log("Grade C");
// } else if (studentScore >= 60) {
//   console.log("Grade D");
// } else if (studentScore >= 50) {
//   console.log("Grade E");
// } else {
//   console.log("Grade F");
// }

// Switch
console.log("===================== SWITCH =====================");
switch (true) {
  case studentScore >= 90:
    console.log("Grade A");
    break;

  case studentScore >= 80:
    console.log("Grade B");
    break;

  default:
    console.log("Grade F");
}

// For Loop
for (let x = 0; x <= 20; x = x + 1) {
  console.log("LOOPING: ", x);
}

const sexTypeMale = true;
if (sexTypeMale) {
  console.log("i am a male");
} else {
  console.log("i am a female");
}
console.log("===================== WHILE LOOP =====================");
let M = 0;
while (M < 10) {
  M = M + 1;
  console.log(M);
}

console.log("===================== DO...WHILE LOOP =====================");
let N = 0;
do {
  N = N + 1;
  console.log(N);
} while (N < 10);

console.log("===================== ASSESSMENT =====================");
const sex = "Male"; // Female

if (sex === "Male") {
  console.log("I am a male");
} else {
  console.log("I am a female");
}

let x = 0;

do {
  x++; // x = x+1
} while (x < 3);

console.log(x); // 2

console.log("===================== FUNCTIONS =====================");
function greet() {
  console.log("Hello Musa");
}

greet();

// const greet = function () {
//   console.log("Hello Jamiu");
// }; // Function Expression

// const greet = () => {
//   console.log("Hi Mujeeb");
// }; // Arrow Function

function add(a, b) {
  const total = a + b;
  console.log(total);
}
add(10, 4);

console.log("===================== PLAYGROUND =====================");
const language = "";

if (language === "Javascript") {
  document.querySelector("h2").textContent = "Javascript";
  document.querySelector("p").textContent =
    "Javascripting is a scripting language";
} else if (language === "Css") {
  document.querySelector("h2").textContent = "Css";
  document.querySelector("p").textContent = "Css is a static styling language";
} else {
  document.querySelector("h2").textContent = "";
  document.querySelector("p").textContent = "";
}

const country = "Nigeria";
const population = 250_000_000;
const isIsland = false;
const officialLanguage = "English";

if (officialLanguage === "English" && population < 50_000_000 && !isIsland) {
  console.log(`You should live in ${country} :)`);
} else {
  console.log(`${country} does not meet your criteria :(`);
}
