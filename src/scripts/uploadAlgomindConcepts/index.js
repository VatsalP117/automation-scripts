import { runPipeline } from "../../core/runner.js";
import { readMarkdown } from "../../core/fileReader.js";
import { httpClient } from "../../core/httpClient.js";
import { parseConcepts } from "./parser.js";
import { transformConcept } from "./transform.js";

async function uploadConcept(payload) {
    await httpClient.post("/internal/concepts", payload);
}

runPipeline({
    read: readMarkdown,
    parse: parseConcepts,
    transform: transformConcept,
    upload: uploadConcept
});
