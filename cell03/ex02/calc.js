setInterval(function() {
    alert("Please, use me...");
}, 30000);

const form = document.getElementById("calc-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const leftStr = document.getElementById("left-num").value.trim();
    const rightStr = document.getElementById("right-num").value.trim();
    const op = document.getElementById("operator").value;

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
