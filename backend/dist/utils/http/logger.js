// const fs = require("fs");
// const path = require("path");
// const logsDir = path.join(__dirname + "../../logs");
// if (!fs.existsSync(logsDir)) {
//   fs.mkdirSync(logsDir, { recursive: true });
// }
//
function log(type, message, metadata) {
    const timestamp = new Date().toISOString();
    // const logEntry = {
    //   timestamp,
    //   type,
    //   message,
    //   metadata,
    // };
    console.log(`[${timestamp}] ${type.toUpperCase()}: ${message}`, metadata);
}
export const info = (message, metadata) => log("Info", message, metadata);
export const error = (message, metadata) => log("Error", message, metadata);
export const warn = (message, metadata) => log("Warn", message, metadata);
export const debug = (message, metadata) => log("Debug", message, metadata);
//# sourceMappingURL=logger.js.map