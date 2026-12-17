const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function validatePositiveNumber() {
    let number;

    do {
        const input = await new Promise((resolve) => {
            rl.question("Enter a positive number: ", resolve);
        });

        number = Number(input);

        if (Number.isNaN(number) || number <= 0) {
            console.log("Invalid input. Please enter a positive number.\n");
        }

    } while (Number.isNaN(number) || number <= 0);

    console.log(`Valid number entered: ${number}`);

    rl.close();
}

validatePositiveNumber();