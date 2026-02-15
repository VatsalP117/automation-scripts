export function parseConcepts(markdown) {
    return markdown
        .split(/^###\s+/gm)
        .slice(1)
        .map(block => {
            const lines = block.trim().split("\n");

            const titleLine = lines[0].trim();
            const title = titleLine.replace(/^\d+\.\s*/, "");

            const content = lines.slice(1).join("\n").trim();

            return {
                title,
                content
            };
        });
}
