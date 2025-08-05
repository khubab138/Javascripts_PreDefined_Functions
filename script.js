

// _        STRING

const name = "Khubab"

if ( typeof name === "string") {
    console.log("My name is",name)
}else {
    console.log("you are not a string")
}

//---------------------------------------------------------------------------------

//             ARRAY

const name = ["Khubab"]

if (Array.isArray(name)) {
    console.log("My name is",name)
}else {
    console.log("you are not a string")
}

//------------------------------------------------------------------------------------

//             NESTED IF ELSE

const person = 'KHUBAB'

if(Array.isArray(person)){
    console.log("person is Array")
}else if(typeof person === 'string'){
    console.log("person is String")
}else {
    return console.log('my name is', person)
}
//--------------------------------------------------------------------------------------------

//                          TERNARY operator

 function checkName (name){
 return typeof name === 'string' ? `this is string and name is:${name}` : `this is not a string and Query is:${name}`
 }

 console.log(checkName('khubab'))
 console.log(checkName(123))

//---------------------------------------------------------------------------------------------------

//                              SWITCH case

function chekDay(day){

    switch (day) {
        case 'monday':
            console.log(`time to do some work cause its ${day}`)
            break;
            case 'tuesday':
                console.log(`keep doing some work cause its ${day}`)
                break;
                case 'wednesday':
                    console.log(`midweek cause its ${day}`)
                    break;
                    case 'thursday':
                        console.log(`Almost last day cause its ${day}`)
                        break;
                        case 'friday':
                            console.log(`last day of work cause its ${day}`)
                            break;
                            case 'sunday':
                                case 'saturday' :
                                    console.log(`have fun its ${day}`)
                                    break;

                                    default:
                                        console.log(`${day} :is not a day`)
                                    }
                                }

                                chekDay("monday")
                                chekDay("saturday")
                                chekDay("sunday")
                                chekDay("Khubab")

// ===========------------------------------------------------------------------------------------------

//                        LOOPS

// first it will iterate and then add in next iteration

for(let i=0; i<5 ;  ++i){
       console.log(i)
}

//  added on first Iteration

for(let i=0; i<5 ;  ){
    ++i
       console.log(i)
}

//                 Nested Loop
//Printing a table only for given argument but if you want print 1 to 5 just remove the the if condition

function Table(a) {
  for (let i = 1; i <= a; i++) {
    if (i !== a) continue
    for (let j = 1; j <= 10; j++) {
      console.log(`${i} * ${j} = ${i * j}`);
    }
}
}
Table(5)
Table(7)

//----------------------------------------------------------------------------------------------------------------

//                           WHILE

function wLoop(a) {
  let i = 1;
  while (i <= a) {
      console.log(i * a);
      i++;
  }
}
wLoop(5);
wLoop(10);

//                      Do WHile
age=19
do{
console.log(`Assalam-0-Alaikum, Welcome Mr. : ${"Khubab"}`)
}while(age<18)

// -----------------------------------------------------------------------------------------------------

//                                 FUNCTION DECLARATION : Can be hoisted

abc("Khubab")
function abc (Name){
    console.log(`hello ${Name}`)
}

abc("Khizer")

// -----------------------------------------------------------------------------------------------------

//         REST and SPREAD OPERATORS

const arr1 = [1,2,3]
let arr2 = [...arr1,4,5,6]
const obj = arr2.join(",")
function sum(...num) {
  return num.reduce((a, b) => a + b);
}
const numbers = obj.split(',').map(Number)
console.log(sum(...numbers));

//                        SPLICE

const num = [1,2,3,4,5]
num.splice(1,3,'s','t')
console.log(num)

//                          REDUCE

const Company = [
  { name: "abc", category: "Product Based", start: 1981, end: 2004 },
  { name: "efg", category: "Product Based", start: 1992, end: 2008 },
  { name: "hij", category: "Product Based", start: 1999, end: 2007 },
  { name: "klm", category: "Service Based", start: 1989, end: 2010 },
  { name: "nop", category: "Service Based", start: 1989, end: 2010 },
];

const ages = [12, 33, 44, 67, 45, 56, 57, 76, 67, 90, 19];

//                       FOREACH

for(i=0; i<Company.length; i++){
    console.log( Company[i].name)
// }

Company.forEach((comp, index) => console.log(index+2, comp.name));

Company.forEach(function(comp, index){
    console.log(comp.name, index+1)
});

//                   FILTER

const Comp = Company.filter((comp) => comp.category !== "Product Based");

console.log(Comp);

                    MAP

Company.map(function(comp,index){
    console.log(comp, index)
})

const Names = Company.map((comp, index)=>{
    return `${comp.name}: Estd ${comp.start}`
})

console.log(Names)

//                SORT

const sortComp = Company.sort(function(c1, c2){
 return c1.start > c2.start ? 1 : -1
})

const sortComp = Company.sort((c1, c2) => c1.start - c2.start);

console.log(sortComp);

//                         REDUCE

let totalAges = 0;

for (let i = 0; i < ages.length; i++) {
  totalAges += ages[i];
}

const Tages = ages.reduce(function(total, age){
  return total + age
},0)
console.log(Tages);

// ===================================================================================================================

//                                   HIGH ORDER FUNCTION

function add(a, b, cb) {
  let Result = a + b;
  cb(Result);
}

add(3, 4, function (val) {
  console.log(val);
});

///////////               CALLBACK

function summation(a,b,callAbck) {
  let res = a + b;
  callAbck(res);
}
function Result(res) {
  console.log(res);
}

summation(1, 30,Result);

//===========================================================================================

function calc(n) {
  let res = 0;
  for (let i = 0; i <= n; i++) {
    res += i;
  }
  return res;
}

function memoize(fun) {
  let cache = {};
  return function (...args) {
    let n = args[0];
    if (n in cache) {
      console.log("cache");
      return cache[n];
    } else {
      console.log("First Time");
      let result = fun(n);
      cache[n] = result;
      return result;
    }
  };
}
console.time();
const eff = memoize(calc);
console.log(eff(5));
console.log(eff(5));
console.log(eff(6));
console.timeEnd();
