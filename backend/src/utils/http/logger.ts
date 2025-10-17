// const fs = require("fs");
// const path = require("path");
// const logsDir = path.join(__dirname + "../../logs");
// if (!fs.existsSync(logsDir)) {
//   fs.mkdirSync(logsDir, { recursive: true });
// }

import type { LogType } from "../../types.js";

//

function log(type: LogType, message: string, metadata?: any) {
  const timestamp = new Date().toISOString();
  // const logEntry = {
  //   timestamp,
  //   type,
  //   message,
  //   metadata,
  // };
  console.log(`[${timestamp}] ${type.toUpperCase()}: ${message}`, metadata);
}

export const info = (message: string, metadata?: any) =>
  log("Info", message, metadata);
export const error = (message: string, metadata?: any) =>
  log("Error", message, metadata);
export const warn = (message: string, metadata?: any) =>
  log("Warn", message, metadata);
export const debug = (message: string, metadata?: any) =>
  log("Debug", message, metadata);
