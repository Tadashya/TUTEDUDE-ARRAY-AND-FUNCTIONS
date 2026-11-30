// Dummy array provided in the assignment
let numbers = [4, 8, 2, 11, 6, 7, 10];

// Arrow function to find the maximum number in an array
const findMaximum = (arr) => {
    let maximum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maximum) {
            maximum = arr[i];
        }
    }

    return maximum;
};

// Anonymous function to calculate the sum of all array elements
const calculateSum = function (arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
};

// Function declaration to count odd numbers in an array
function countOddNumbers(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            count++;
        }
    }

    return count;
}

// Call each function using the same array
let maximumNumber = findMaximum(numbers);
let totalSum = calculateSum(numbers);
let oddNumberCount = countOddNumbers(numbers);

// Display results in the console in the sample-output format
console.log("Ex Array:-", numbers);
console.log("Maximum number:", maximumNumber);
console.log("Sum of all elements:", totalSum);
console.log("Count of odd numbers:", oddNumberCount);

// Display the same results on the webpage
document.getElementById("array-output").textContent = `[${numbers.join(", ")}]`;
document.getElementById("maximum-output").textContent = maximumNumber;
document.getElementById("sum-output").textContent = totalSum;
document.getElementById("odd-output").textContent = oddNumberCount;
