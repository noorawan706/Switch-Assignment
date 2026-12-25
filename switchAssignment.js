// Question 1:

// Logic:
// . Take a number from 1 to 7.
// . Use switch statement.
// . Match the number with its case.
// . Print the corresponding day.
// . Use default for invalid numbers.

// Program:

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid Day");
}

// Question 2: 

//Logic:
// . Declare a variable named month.
// . Store a number from 1 to 12.
// . Use a switch statement.
// . Match the number with its corresponding month.
// . Use default for invalid numbers.

let month = 5;

switch (month) {
    case 1:
        console.log("January");
        break;

    case 2:
        console.log("February");
        break;

    case 3:
        console.log("March");
        break;

    case 4:
        console.log("April");
        break;

    case 5:
        console.log("May");
        break;

    case 6:
        console.log("June");
        break;

    case 7:
        console.log("July");
        break;

    case 8:
        console.log("August");
        break;

    case 9:
        console.log("September");
        break;

    case 10:
        console.log("October");
        break;

    case 11:
        console.log("November");
        break;

    case 12:
        console.log("December");
        break;

    default:
        console.log("Invalid Month");
}

//QUESTION:3

//Logic:
// . Declare two variables num1 and num2.
// .Store two numbers in these variables.
// . Declare an operator variable.
// . Use switch to check the selected operator.
// . Perform addition, subtraction, multiplication, or division.
// . Use default for an invalid operator.

let num1 = 20;
let num2 = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition:", num1 + num2);
        break;

    case "-":
        console.log("Subtraction:", num1 - num2);
        break;

    case "*":
        console.log("Multiplication:", num1 * num2);
        break;

    case "/":
        if (num2 !== 0) {
            console.log("Division:", num1 / num2);
        } else {
            console.log("Cannot divide by zero");
        }
        break;

    default:
        console.log("Invalid Operator");
}

//Question: 4 
//logic:
// . Declare a variable named number.
// . Store a number from 1 to 5.
// . Use a switch statement.
// . Match the number with its corresponding word.
// . Use default for invalid numbers.


let number = 4;

switch (number) {
    case 1:
        console.log("One");
        break;
    case 2:
        console.log("Two");
        break;
    case 3:
        console.log("Three");
        break;
    case 4:
        console.log("Four");
        break;
    case 5:
        console.log("Five");
        break;
    default:
        console.log("Invalid Number");
}

//Question: 5
//Logic: 
// . Declare a variable named grade.
// . Store a grade (A, B, C, or D).
// . Use a switch statement.
// . Match the grade with its corresponding case.
// . Print a message according to the grade.
// . Use default for invalid grades.

let grade = "A";

switch (grade) {
    case "A":
        console.log("Excellent Performance");
        break;
    case "B":
        console.log("Very Good Performance");
        break;
    case "C":
        console.log("Good Performance");
        break;
    case "D":
        console.log("Needs Improvement");
        break;
    default:
        console.log("Invalid Grade");
}

//Question:6 
//Logic:
// . Declare a variable named color.
// . Store a traffic light color.
// . Use a switch statement.
// . Match the color with its corresponding case.
// . Print the appropriate action.
// . Use default for invalid colors.

let color = "red";

switch (color) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Get Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Traffic Light Color");
}