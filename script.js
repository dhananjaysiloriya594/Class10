
// Conditinal Statements   





// Write a program that checks whether a number is positive, negative, or zero.
{let number=-2;
if (number>0) {
    console.log("The number is positive.");// output for positive  numbers
} else if (number<0) {
    console.log("The number is negative.");// for negative numbers
} else {
    console.log("The number is zero.");//for zero
}
}


// Check if a number is even or odd.
{
let number=3; //same variable can be used different times in different blocks can wont be overwritten or override because of block scope as local variables are initialised as well as deleted upon function calling
if( number % 2 ==0) //returns remainder if remainder is 0 its even
{console.log( "this is an even number ")} //for even number
else{
    console.log("the number is an odd number")// for odd number
}
}

//Take an age as input and check if the person is eligible to vote (18+ years).
{
    let age=8
    if (age>=18){
         console.log("you can give vote")
    }
    else{
         console.log("you cannot give vote")
    }
}

//Write a program to check whether a given character is a vowel or consonant.
{
    let char='m'
    if(char=='a' || char=='e' || char =='i' || char=='o' ||char=='u')// or and && used for multiple conditions in same conditional statement
    {
        console.log("the character is a vowel")
    }
    else{
        console.log("the character is a consonant")
    }
}

/* Create a program that checks whether a person can get a discount:

If age < 12 → 50% discount

If age between 12 and 18 → 25% discount

Else → No discount */
{
    let age=12
    if(age<=12)
    {
        discount='50%'
    }
    else if(age>12 && age<=18)
    {
        discount='25%'
    }
    else{
        discount=null
    }
    console.log(discount)
}
//Write a program to find the largest of three numbers.
{
    let a=10 ,b=20,c=15; // declare multiple variables in single line
    if(a>b && a>c){
        largestNumber=a+' a' //+ sign used for displaying multiple items at once
    }
    else if(b>a && b>c){
        largestNumber=b+' b'
    }
else{
    largestNumber=c+' c'
}
console.log(largestNumber)
}
//Check whether a year is a leap year or not.
{
    year='2020'
    if(year %4 ==0 && year %100 !=0 || year %400 ==0)//Type Coercion (Type casting as string dividedd by a number) , it would return a NAN if the string was not a number eg. Name/2 = NAN but '4'/2=2...
    {
        console.log("leap year")
    }
    else{
        console.log("not a leap year")
    }
}
//Create a program that checks the day of the week (1–7) and prints the name using a switch statement.
{
    day=8
    switch(day){                   //switch statement to check day of week
        case(1):                    // case used to check the value of day
        console.log('Monday')
        break;
        case(2):
        console.log('Tuesday')
        break;
        case(3):
        console.log('Wednesday')
        break;
        case(4):
        console.log('Thursday')
        break;
        case(5):
        console.log('Friday')
        break;
        case(6):
        console.log('Saturday')
        break;
        case(7):
        console.log('Sunday')
        break;
        default:                // default case if no match is found (compulsory)
        console.log('Invalid day')
    }
}

//loops



//Print numbers from 1 to 10 using a for loop.
{
    for(let i=1; i<=10; i++){           //initialize + condition + increment
        console.log(i)
    }
}

//Use a while loop to print numbers from 10 down to 1. with step 2
{
    let x=10; //initialise variable
    while(x>=1)
    {
        console.log(x)
        x-=2;
    }
}

//Find the factorial of a number (e.g., 5! = 120).

{
    let num=5;
    let factorial=1;
    for(let i=1; i<=num; i++){
        factorial *= i; // multiply the current value of factorial by i
    }
    console.log(factorial);
}
//Reverse a string using a loop
{
    let str='rohit';
    let reversedStr=''; //initialize empty string to store reversed string
    for(let i=str.length-1; i>=0; i--){
        reversedStr += str[i]; // append each character in reverse order
    }
    console.log(reversedStr);
}

//Star print pattern
{
    for(let x=1; x<=5; x++){
        
        console.log('* '.repeat(x))
    }
}

{
    for(let x=1; x<=5; x++){
        let a = "";
        for(let y=1; y<=x; y++){
            a += y + " ";
        }
        console.log(a);
    }
}

{
    for (let i = 1; i <= 5; i++) {
       
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += j;
  }
  console.log(row);
}
}
{ 
    console.log(add);
    add(2,4);
    function add(a,b){
        return a + b; // function to add two numbers
    }
    console.log(add(2,3)); 
}



//functions


//simple function 

function add(a,b){
    return a+b;
}
 let x = add(10,20);
console.log(x); // Output: 30


//Anonymous function
{


let add = function (a,b){
    return a - b;
}
let y = add(10,20);
console.log(y); 
}

//Arrow function
{
    let greet = (name) => {
        return "Hello " + name;
    }
    let z = greet("Alice");
    console.log(z); // Output: Hello Alice
}
//IIFE (Immediately Invoked Function Expression)
{
    (function() {
        console.log("This is an IIFE");
    })(); // Output: This is an IIFE
}

//pure function
{
    function pure(){
        return 'hey';
    }
    console.log(pure());
}
//inpure function
let impure=0
{
function abcd(){
    return impure+=1;
}
console.log(abcd());
console.log(abcd());
console.log(abcd());
}
console.log('drqthwvxasbcidk')
//callback function  && higher order function
{
    
    function qwerty(a,b,tru){                 //higher order function as it accept another function as a parameter
        let c = a + b;
        console.log(c);
        console.log( tru(5,5) )//calling the callback function
        return 'hello';
    }
     function multiply(x,y){               
        return x * y;
    }
    console.log(qwerty(10,20,multiply));          //here multiply is passed in qwerty as a argument so multiply is callback and qwerty is higher order function
}


