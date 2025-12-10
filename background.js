chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "encryptText",
        title: "Encrypt",
        contexts: ["selection"]
    });

    chrome.contextMenus.create({
        id: "decryptText",
        title: "Decrypt",
        contexts: ["selection"]
    });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === "encryptText") {
        chrome.tabs.sendMessage(tab.id, { action: "encrypt" });
    }

    if (info.menuItemId === "decryptText") {
        chrome.tabs.sendMessage(tab.id, { action: "decrypt" });
    }
});
