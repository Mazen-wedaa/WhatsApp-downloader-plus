const yaml = require("js-yaml");
const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "config.yaml");
const config = yaml.load(fs.readFileSync(configPath, "utf8"));

// Replace environment variables
function replaceEnv(obj) {
    for (const key in obj) {
        if (typeof obj[key] === "string" && obj[key].startsWith("${") && obj[key].endsWith("}")) {
            const envVar = obj[key].substring(2, obj[key].length - 1);
            obj[key] = process.env[envVar] || obj[key];
        } else if (typeof obj[key] === "object" && obj[key] !== null) {
            replaceEnv(obj[key]);
        }
    }
}

replaceEnv(config);

module.exports = { config };


