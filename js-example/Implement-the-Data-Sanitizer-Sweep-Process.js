

console.log("------------------------------------- Build A String Repeating Function ---------------------------------------");


function sanitizeLog(entry, disallowedCharacters) {
  for (let char of disallowedCharacters) {
    entry = entry.replaceAll(char, "#");
  }

  return entry;
}

function cleanLogs(logs, disallowedCharacters) {
  let sanitizedCount = 0;
  let informationalCount = 0;

  for (let i = 0; i < logs.length; i++) {

    // Stop if the entry contains $
    if (logs[i].includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }

    // Skip informational entries
    if (logs[i].startsWith("/")) {
      informationalCount++;
      continue;
    }

    // Sanitize all other entries
    logs[i] = sanitizeLog(logs[i], disallowedCharacters);
    sanitizedCount++;
  }

  return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitizedCount}. Informational Entry Count: ${informationalCount}. Finished sanitizing logs.`;
}
