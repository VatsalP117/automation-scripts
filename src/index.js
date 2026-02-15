const script = process.argv[2];

switch (script) {
    case "concepts":
        await import("./scripts/uploadAlgomindConcepts/index.js");
        break;

    default:
        console.log("Unknown script");
}
