import "dotenv/config";
import path from "path";

export const config = {
    env: process.env.NODE_ENV || "development",

    api: {
        baseUrl: process.env.API_BASE_URL,
        token: process.env.CLERK_TOKEN,
        timeout: 10000
    },

    paths: {
        root: process.cwd(),
        dataDir: path.resolve(process.cwd(), "data"),
        mdFile: process.env.MD_FILE_PATH
            ? path.resolve(process.env.MD_FILE_PATH)
            : path.resolve(process.cwd(), "data/algomind-complete.md")
    },

    behavior: {
        retryAttempts: 3,
        dryRun: process.env.DRY_RUN === "true",
        delayBetweenRequests: 200
    }
};
