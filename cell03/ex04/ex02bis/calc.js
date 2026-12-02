$(document).ready(function() {
    setInterval(function() {
        alert("Please, use me...");
    }, 30000);

    $("#calc-form").submit(function(event) {
        event.preventDefault();

        const leftStr = $("#left-num").val().trim();
        const rightStr = $("#right-num").val().trim();
        const op = $("#operator").val();
        const isPositiveInt = /^\d+$/;

        if (!isPositiveInt.test(leftStr) || !isPositiveInt.test(rightStr)) {
            alert("Error :(");
            return;
        }

        const left = parseInt(leftStr, 10);
        const right = parseInt(rightStr, 10);

        if ((op === "/" || op === "%") && right === 0) {
            alert("It's over 9000!");
            console.log("It's over 9000!");
            return;
        }

        let result;
        if (op === "+") result = left + right;
        else if (op === "-") result = left - right;
        else if (op === "*") result = left * right;
        else if (op === "/") result = left / right;
        else if (op === "%") result = left % right;

        alert(result);
        console.log(result);
    });
});
