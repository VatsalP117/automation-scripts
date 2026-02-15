import fs from "fs";
import { config } from "../config.js";

export function readMarkdown() {
    return fs.readFileSync(config.mdPath, "utf-8");
}
