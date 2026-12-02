const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");

function saveCookies() {
    const items = [];
    for (let i = 0; i < ftList.children.length; i++) {
        items.push(ftList.children[i].textContent);
    }
    document.cookie = "todos=" + encodeURIComponent(JSON.stringify(items)) + "; path=/; max-age=31536000";
}

function addTodoElement(text, save = true) {
    const div = document.createElement("div");
    div.textContent = text;

    div.addEventListener("click", function() {
        if (confirm("Do you want to remove this TO DO?")) {
            ftList.removeChild(div);
            saveCookies();
        }
    });

    ftList.prepend(div);
    if (save) {
        saveCookies();
    }
}

function loadCookies() {
    const cookies = document.cookie.split("; ");
    for (let c of cookies) {
        if (c.startsWith("todos=")) {
            try {
                const items = JSON.parse(decodeURIComponent(c.substring(6)));
                for (let i = items.length - 1; i >= 0; i--) {
                    addTodoElement(items[i], false);
                }
            } catch (e) {}
        }
    }
}

newBtn.addEventListener("click", function() {
    const text = prompt("Enter a new TO DO:");
    if (text && text.trim() !== "") {
        addTodoElement(text.trim(), true);
    }
});

loadCookies();
