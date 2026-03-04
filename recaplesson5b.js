// question 1
const printEvenNumbers = (n) => {
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            console.log(`even numbers ${i}`);
        }
    }
};

// Example usage
printEvenNumbers(10);

// question 2
const printOddNumbers = (n) => {
    let i = 1;
    while (i <= n) {
        if (i % 2 !== 0) {
            console.log(`the odd numbers are ${i}`);
        }
        i++;
    }
};

// Example usage
printOddNumbers(10);




// question 3
const printNumbersDescending = (n) => {
    for (let i = n; i >= 1; i--) {
        console.log(i);
    }
};

printNumbersDescending(5);

// question 4
const square = (num) => {
    console.log(`answer is ${num * num}`);
};

// Example usage
square(4);  // Logs: 16

// question 5
const fizzBuzz = (n) => {
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
};

// Example usage
fizzBuzz(15);
