import os from "os";

// Helper function to convert bytes to GB
const toGB = (b) => (b / 1024 / 1024 / 1024).toFixed(2);

// Get operating system platform (e.g., 'linux', 'darwin', 'win32')
console.log("Platform:", os.platform());

// Get operating system name (e.g., 'Linux', 'Darwin', 'Windows_NT')
console.log("OS Type:", os.type());

// Get operating system release version
console.log("OS Release:", os.release());

// Get operating system version string
console.log("OS Version:", os.version());

// Get CPU architecture (e.g., 'x64', 'arm', 'arm64')
console.log("Architecture:", os.arch());

// Get information about each CPU core
console.log("\nCPU Information:");
os.cpus().forEach((cpu, index) => {
  console.log(`Core ${index}:`, cpu.model, `@ ${cpu.speed} MHz`);
});

// Get total system memory in GB
console.log("\nTotal Memory:", toGB(os.totalmem()), "GB");

// Get free system memory in GB
console.log("Free Memory:", toGB(os.freemem()), "GB");

// Get system uptime in seconds
console.log("System Uptime:", os.uptime(), "seconds");

// Get hostname of the operating system
console.log("Hostname:", os.hostname());

// Get home directory of the current user
console.log("Home Directory:", os.homedir());

// Get temporary directory path
console.log("Temp Directory:", os.tmpdir());

// Get end-of-line marker for the current OS
console.log("EOL:", JSON.stringify(os.EOL));

// Get network interfaces and their addresses
console.log("\nNetwork Interfaces:");
console.log(os.networkInterfaces());

// Get information about currently logged-in user
console.log("\nUser Info:");
console.log(os.userInfo());
