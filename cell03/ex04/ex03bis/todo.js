$(document).ready(function() {
    function saveCookies() {
        const items = [];
        $("#ft_list").children().each(function() {
            items.push($(this).text());
        });
        document.cookie = "todos=" + encodeURIComponent(JSON.stringify(items)) + "; path=/; max-age=31536000";
    }

    function addTodoElement(text, save = true) {
        const $div = $("<div></div>").text(text);

        $div.click(function() {
            if (confirm("Do you want to remove this TO DO?")) {
                $(this).remove();
                saveCookies();
            }
        });

        $("#ft_list").prepend($div);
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

    $("#new-btn").click(function() {
        const text = prompt("Enter a new TO DO:");
        if (text && text.trim() !== "") {
            addTodoElement(text.trim(), true);
        }
    });

    loadCookies();
});
