import fs from "fs";
import path from "path";

// Create a test directory
const testDir = "./test-fs";

// 1. Create a directory (synchronous)
// Creates a new directory if it doesn't exist
if (!fs.existsSync(testDir)) {
  fs.mkdirSync(testDir);
  console.log("Directory created:", testDir);
}

// 2. Write to a file (synchronous)
// Creates a new file or overwrites existing file
const filePath = path.join(testDir, "example.txt");
fs.writeFileSync(filePath, "Hello, this is a test file!\n");
console.log("File written:", filePath);

// 3. Append to a file (synchronous)
// Adds content to the end of an existing file
fs.appendFileSync(filePath, "This line was appended.\n");
console.log("Content appended to file");

// 4. Read a file (synchronous)
// Reads the entire file content as a string
const content = fs.readFileSync(filePath, "utf8");
console.log("\nFile content:");
console.log(content);

// 5. Check if file exists (synchronous)
// Returns true if the path exists, false otherwise
const exists = fs.existsSync(filePath);
console.log("File exists:", exists);

// 6. Get file stats (synchronous)
// Returns information about the file (size, creation date, etc.)
const stats = fs.statSync(filePath);
console.log("\nFile stats:");
console.log("Size:", stats.size, "bytes");
console.log("Created:", stats.birthtime);
console.log("Modified:", stats.mtime);
console.log("Is file:", stats.isFile());
console.log("Is directory:", stats.isDirectory());

// 7. Read directory contents (synchronous)
// Returns an array of filenames in the directory
const files = fs.readdirSync(testDir);
console.log("\nFiles in directory:", files);

// 8. Copy a file (synchronous)
// Creates a copy of the file
const copyPath = path.join(testDir, "copy.txt");
fs.copyFileSync(filePath, copyPath);
console.log("File copied to:", copyPath);

// 9. Rename/move a file (synchronous)
// Renames or moves a file to a new location
const newPath = path.join(testDir, "renamed.txt");
fs.renameSync(copyPath, newPath);
console.log("File renamed to:", newPath);

// 10. Delete a file (synchronous)
// Removes a file from the filesystem
fs.unlinkSync(newPath);
console.log("File deleted:", newPath);

// 11. Create a file with async/await (using promises)
// Modern asynchronous way to work with files
const asyncExample = async () => {
  const asyncFilePath = path.join(testDir, "async-example.txt");

  // Write file asynchronously
  await fs.promises.writeFile(
    asyncFilePath,
    "This was written asynchronously!"
  );
  console.log("\nAsync file written:", asyncFilePath);

  // Read file asynchronously
  const asyncContent = await fs.promises.readFile(asyncFilePath, "utf8");
  console.log("Async file content:", asyncContent);

  // Delete async file
  await fs.promises.unlink(asyncFilePath);
  console.log("Async file deleted");
};

// Run async example
asyncExample().then(() => {
  // 12. Clean up: Remove the test directory (synchronous)
  // Removes directory and all its contents recursively
  fs.rmSync(testDir, { recursive: true, force: true });
  console.log("\nTest directory cleaned up");
});
