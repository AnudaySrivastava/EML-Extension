// Load current passphrase on page load
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.sync.get("passphrase", data => {
        if (data.passphrase) {
            document.getElementById("passphrase").value = data.passphrase;
            document.getElementById("confirm-passphrase").value = data.passphrase;
        }
    });
});

// Save passphrase
document.getElementById("save-btn").addEventListener("click", () => {
    const passphrase = document.getElementById("passphrase").value;
    const confirmPassphrase = document.getElementById("confirm-passphrase").value;
    const statusDiv = document.getElementById("status");

    // Validation
    if (!passphrase) {
        showStatus("Please enter a passphrase.", "error");
        return;
    }

    if (passphrase !== confirmPassphrase) {
        showStatus("Passphrases do not match!", "error");
        return;
    }

    if (passphrase.length < 6) {
        showStatus("Passphrase must be at least 6 characters long.", "error");
        return;
    }

    // Save to storage
    chrome.storage.sync.set({ passphrase }, () => {
        showStatus("Passphrase saved successfully!", "success");
    });
});

// Show status message
function showStatus(message, type) {
    const statusDiv = document.getElementById("status");
    statusDiv.textContent = message;
    statusDiv.className = "status " + type;
    
    // Clear success message after 3 seconds
    if (type === "success") {
        setTimeout(() => {
            statusDiv.className = "status";
        }, 3000);
    }
}
