
/*
    Generic pipeline runner
    Each new script can define its parser and transform functions and use this runner
*/
import { retry } from "./retry.js";

export async function runPipeline({
    read,
    parse,
    transform,
    upload
}) {
    const raw = await read();
    const items = parse(raw);

    console.log(`📦 Parsed ${items.length} items\n`);

    for (const item of items) {
        const payload = transform(item);

        await retry(() => upload(payload), 3);

        console.log(`✅ Uploaded: ${payload.title}`);
    }

    console.log("\n🎉 Pipeline complete");
}
