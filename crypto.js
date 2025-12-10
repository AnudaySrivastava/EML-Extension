async function getKey(passphrase, salt = "fixed-salt-123") {
    const enc = new TextEncoder();

    const baseKey = await crypto.subtle.importKey(
        "raw",
        enc.encode(passphrase),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: enc.encode(salt),
            iterations: 50000,
            hash: "SHA-256"
        },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

async function encryptText(text, passphrase) {
    const key = await getKey(passphrase);
    const iv = crypto.getRandomValues(new Uint8Array(12));

    const encoded = new TextEncoder().encode(text);
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);

    return btoa(
        JSON.stringify({
            iv: Array.from(iv),
            data: Array.from(new Uint8Array(cipher))
        })
    );
}

async function decryptText(encoded, passphrase) {
    const object = JSON.parse(atob(encoded));

    const iv = Uint8Array.from(object.iv);
    const data = Uint8Array.from(object.data);

    const key = await getKey(passphrase);
    const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);

    return new TextDecoder().decode(decrypted);
}
