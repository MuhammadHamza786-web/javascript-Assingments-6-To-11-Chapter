document.write("Assingments Chapter 6 TO 9"+"<br>");

// // 1. Write a program to take a number in a variable, do the
// // required arithmetic to display the following result in your
// // browser:

let number=10;

alert("The value of a number is = " + number);

++number;

alert("Now The value of a ++number is = "+number);

number++;

alert("Now The value of a number++ is = " + number);

--number;

alert("Now The value of a --number is = " + number);

--number;

alert("Now The value of a --number is = " + number);

// // 2. What will be the output in variables a, b & result after
// // execution of the following script:
// // var a = 2, b = 1;
// // var result = --a - --b + ++b + b--;
// // Explain the output at each stage:
// // --a;
// // --a - --b;
// // --a - --b + ++b;
// // --a - --b + ++b + b--;


// // Question no 2 (1) // (--a)

let value_a=2;

let value_b=1;

--value_a;

alert("The value of --a is="+ value_a);

// // Question no 2 (2) (--a - --b)

let value$a=2;

let value$b=1

let gain=(--value$a - --value$b);

alert("The value of (--a - --b) is ="+ gain);


// // Question no 2 (3) (--a - --b + ++b)

let valueA=2;

let valueB=1;

let output=(--valueA - --valueB + ++valueB);

alert("The value of (--a - --b + ++b) is =" + output);

// // Question no 2 (4) (--a - --b + ++b + b--)

let a=2;

let b=1;

let result=(--a - --b + ++b + b--);

alert("Result (--a - --b + ++b + b--)="+result);


// // 3. Write a program that takes input a name from user &
// // greet the user

let userName=prompt("Enter Your Name");

alert("Welcome To" + userName);

// // 5. Write a program to take input a number from user &
// // display it’s multiplication table on your browser. If user
// // does not enter a new number, multiplication table of 5
// // should be displayed by default.


let useraTableNumber=prompt("Enter Table Number");

if(useraTableNumber === null ||useraTableNumber===""){
for(let i=1; i<=10;i++){
    document.write(5 + "x" + i + "=" +i*5 +"<br>" ) 
}  
}else{
for(let i=1; i<=10;i++){
    document.write(useraTableNumber + "x" + i + "=" +i*useraTableNumber +"<br>" )
}
}

// 6. Take
// a) Take three subjects name from user and store them in 3
// different variables.
// b) Total marks for each subject is 100, store it in another
// variable.
// c) Take obtained marks for first subject from user and
// stored it in different variable d) Take obtained marks for remaining 2 subjects from user
// and store them in variables.
// e) Now calculate total marks and percentage and show the
// result in browser like this.


document.write("Subject:"+"obtained mark:"+"Totalmark:"+"<br>");
let Subject1=prompt("Enter Your First Subject Name");
let Subject2=prompt("Enter Your Second Subject Name");
let Subject3=prompt("Enter Your Third Subject Name");

let totalMark=100;

let obtainedMark_Subject1 = Number(prompt(Subject1+"\n"+"Enter Your Obtained Mark First Subject"));
let obtainedMark_Subject2 = Number(prompt(Subject2+ "\n"+"Enter Your Obtained Mark Second Subject"));
let obtainedMark_Subject3 = Number(prompt(Subject3+ "\n"+"Enter Your Obtained Mark Third Subject"));

let totalObtained=obtainedMark_Subject1+obtainedMark_Subject2+obtainedMark_Subject3;

let totalNumber=totalMark*3;

let percentage=(totalObtained/totalNumber)*100;

document.write(Subject1+":"+ obtainedMark_Subject1+"/"+totalMark+"<br>");
document.write(Subject2+":"+obtainedMark_Subject2+ "/"+totalMark+"<br>");
document.write(Subject3+":"+obtainedMark_Subject3+ "/"+totalMark+"<br>");

document.write("Percentage"+percentage +"%");