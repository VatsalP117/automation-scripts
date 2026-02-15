export async function retry(fn, attempts = 3) {
    let lastError;

    for (let i = 1; i <= attempts; i++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;
            console.log(`Retry ${i}/${attempts}...`);
            await new Promise(r => setTimeout(r, i * 500));
        }
    }

    throw lastError;
}
