const fs = require("fs").promises;

// 1. Write to File
async function writeFile() {
    try {
        await fs.writeFile("promise.txt", "Hello Students!\n");
        console.log("1. File created and data written successfully.");
    } catch (error) {
        console.error("Error writing file:", error.message);
    }
}

// 2. Append Data to File
async function appendFile() {
    try {
        await fs.appendFile("promise.txt", "Welcome to Node.js FS Promises!\n");
        console.log("2. Data appended successfully.");
    } catch (error) {
        console.error("Error appending file:", error.message);
    }
}

// 3. Read File (Encoding: utf-8)
async function readFile() {
    try {
        const data = await fs.readFile("promise.txt", "utf-8");
        console.log("3. File Content:\n" + data.trim());
    } catch (error) {
        console.error("Error reading file:", error.message);
    }
}

// 4. Rename File
async function renameFile() {
    try {
        await fs.rename("promise.txt", "promise_new.txt");
        console.log("4. File renamed to promise_new.txt successfully.");
    } catch (error) {
        console.error("Error renaming file:", error.message);
    }
}

// Main execution runner to preserve sequence
async function runOperations() {
    await writeFile();
    await appendFile();
    await readFile();
    await renameFile();
}

runOperations();