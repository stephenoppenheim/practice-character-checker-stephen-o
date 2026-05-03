const readline = require('readline-sync');

// Initialize variables to manage user input and confirm input
let inputFinalized = false;
let userInput;

// Loop until input is finalized by the user
while (!inputFinalized) {

    // Prompt the user for input, then validate
    userInput = readline.question("Welcome! Please type in a word or phrase: ").trim();
    if (userInput.length === 0) {
        console.log("\nInput cannot be empty. Please try again.");
        continue;
    }

    // Confirm the user's input
    let responseRecieved = false;
    let isCorrect;
    while (!responseRecieved) {
        console.log(`\nGreat!  You typed in ${userInput}`);
        isCorrect = readline.question("Is that correct? (yes/no) ").toLowerCase();
        if (isCorrect !== "yes" && isCorrect !== "no") console.log("\nPlease answer with 'yes' or 'no'.");
        else responseRecieved = true;
    }
    if (isCorrect === "yes") inputFinalized = true;
    console.log();
}

// Prep to allow the user to select index
console.log(`Thank you for confirming! You have typed in: ${userInput}`);
const inputLength = userInput.length;
let findAnotherIndex;

// Loop to allow the user to keep selecting indices until they choose to stop
do {
    const index = readline.question(`Please enter a number between 0 and ${inputLength - 1} to select a character from your input: `, {
        limit: Array.from({ length: inputLength }, (_, i) => String(i)),
        limitMessage: "\n$<lastInput> is not a valid option."
    });

    // Print the character at the selected index
    console.log(`\nYou selected the character: '${userInput[index]}' at index ${index}.`);
    findAnotherIndex = readline.question("\nWould you like to select another index? (yes/no) ").toLowerCase() === "yes";

} while (findAnotherIndex);
