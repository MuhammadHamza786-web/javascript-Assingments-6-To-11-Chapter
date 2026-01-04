// 1. Write a program to take “city” name as input from user. If
// user enters “Karachi”, welcome the user like this:
// “Welcome to city of lights”


let cityName=prompt("Enter Your City Name:");

alert("Welcome To city of lights" +"\n" + cityName);


// 2. Write a program to take “gender” as input from user. If the
// user is male, give the message: Good Morning Sir. If the
// user is female, give the message: Good Morning Ma’am.

let gender=prompt("Enter Your Gender");

gender=gender.toLowerCase();
if(gender ==="male"){
    alert("Good Morning Sir")
}else if(gender === "female"){
    alert("Good Morning Maam");
}else{
    alert("Gender is required");
}

// 3. Write a program to take input color of road traffic signal
// from the user & show the message according to this table:


let signalColor=prompt("Enter Your Signel Color");
signalColor=signalColor.toLowerCase();
if(signalColor === "red"){
    alert("Must Stop");
}else if(signalColor === "yellow"){
    alert("Ready to move");
}else if(signalColor === "green"){
    alert("Move Now");
}else{
    alert("Signel Color is Required");
}



// 4. Write a program to take input remaining fuel in car (in
// litres) from user. If the current fuel is less than 0.25litres,
// show the message “Please refill the fuel in your car”


let fuel=prompt("Enter Your remaining fuel in car (letter)");

if(fuel<0.25){
    alert("“Please refill the fuel in your car”");
}else{
    alert("“The car’s fuel is full”");
}


// 5. Run this script, & check whether alert message would be
// displayed or not. Record the outputs.
 let a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}



// var a = 4;
// if (++a === 5){
//     alert("given condition for variable a is true");
// }
// b. var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }
// c. var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }


// d. var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }

let materialCost = 20000;

let laborCost = 2000;

let totalCost=materialCost + laborCost;

alert(totalCost);

if(totalCost === materialCost + laborCost){
    alert("The cost is equals");
}else{
    alert("The cost is not equals");
}


// 6. Write a program to take input the marks obtained in three
// subjects & total marks. Compute & show the resulting
// percentage on your page. Take percentage & compute
// grade as per following table:



document.write("Mark Sheet"+"<br>");

let obtainedMark=prompt("Enter Your Obtained Mark");

let totalMark=prompt("Enter Your Total Mark");

let percentage=obtainedMark/totalMark*100;

if(percentage>=80){
    document.write("percentage:"+percentage+"%"+"<br>"+"Grade:"+"A-One "+"<br>"+"Remarks:"+"Excellent");
}else if(percentage>=70){
    document.write("percentage:"+percentage+"%"+"<br>"+"Grade:"+"A"+"<br>"+"Remarks:"+"Good");
}else if(percentage>=60){
    document.write("percentage:"+percentage+"%"+"<br>"+"Grade:"+"B"+"<br>"+"Remarks:"+"You need to improve");
}else{
    document.write("percentage:"+percentage+"%"+"<br>"+"Grade:"+"Fail"+"<br>"+"Remarks:"+"Sorry");
}

// 7. Guess game:
// Store a secret number (ranging from 1 to 10) in a variable.
// Prompt user to guess the secret number.
// a. If user guesses the same number, show “Bingo! Correct.
// b. If the guessed number +1 is the secret number, show
// “Close enough to the correct answer”


let secretNumber=8;

let guess_Secret_Number=prompt("Enter Your Guess Number");

if(guess_Secret_Number === secretNumber){
    alert("“Bingo! Correct answer”");
}else if (guess_Secret_Number<=secretNumber) {
    alert("“Close enough to the correct answer”");  
}else{
    alert("You did not guess the correct number");
}

// 8. Write a program to check whether the given number is
// divisible by 3. Show the message to the user if the number
// is divisible by 3.


let userNumber=prompt("Enter Your Number");
 let number=3;
if(userNumber%number===0){
    alert("Number is divisible by 3")
}else{
    alert("Number is not divisible by 3")
}

// 9. Write a program that checks whether the given input is an
// even number or an odd number.

let randomNumber=prompt("Enter Your Number");


if(randomNumber % 2 === 0){
    alert("Number is Even");
}else if(randomNumber % 2 !== 0){
    alert("Number is odd")
}

// 10. Write a program that takes temperature as input and
// shows a message based on following criteria
// a. T > 40 then “It is too hot outside.”
// b. T > 30 then “The Weather today is Normal.”
// c. T > 20 then “Today’s Weather is cool.”
// d. T > 10 then “OMG! Today’s weather is so Cool.”


let userTemperature=prompt("Enter Weather Temperature");

if(userTemperature>40){
    alert("“It is too hot outside”");
}else if(userTemperature>30){
    alert("“The Weather today is Normal”");
}else if(userTemperature>20){
    alert("“Today’s Weather is cool”");
}else if(userTemperature>10){
    alert("“OMG! Today’s weather is so Cool”");
}else{
    alert("Cold weather");
}

// 11. Write a program to create a calculator for +,-,*, / & %
// using if statements. Take the following input:
// a. First number
// b. Second number
// c. Operation (+, -, *, /, %)
// Compute & show the calculated result to user.

let firstNumber=Number(prompt("Enter Your Number"));

let secondNumber=Number(prompt("Enter Your Second Number"));

let addNumber=firstNumber + secondNumber;

alert(addNumber);


let firstNumber1=Number(prompt("Enter Your Number"));

let secondNumber2=Number(prompt("Enter Your Second Number"));

let subNumber=firstNumber1 - secondNumber2;

alert(subNumber);