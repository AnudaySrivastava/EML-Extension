// === Load passphrase (default: "secret123") ===
async function getPassphrase() {
    return new Promise(resolve => {
        chrome.storage.sync.get("passphrase", data => {
            resolve(data.passphrase || "secret123");
        });
    });
}

// === Listen for encryption/decryption commands ===
chrome.runtime.onMessage.addListener(async (msg) => {
    const selection = window.getSelection().toString().trim();
    if (!selection) {   
        alert("No text selected.");
        return;
    }

    const pass = await getPassphrase();

    if (msg.action === "encrypt") {
        const encrypted = await encryptText(selection, pass);
        const encryptedMessage = "[ENC]" + encrypted;
        await navigator.clipboard.writeText(encryptedMessage);
        alert("Encrypted message copied!\nPress Ctrl+V to paste.");
    }

    if (msg.action === "decrypt") {
        if (!selection.startsWith("[ENC]")) {
            alert("This text is not encrypted.");
            return;
        }

        const encrypted = selection.slice(5);
        const decrypted = await decryptText(encrypted, pass);
        alert(decrypted);
    }
});
