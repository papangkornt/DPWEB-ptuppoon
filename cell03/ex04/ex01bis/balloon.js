$(document).ready(function() {
    const colors = ["red", "green", "blue"];
    let size = 200;
    let colorIndex = 0;

    function updateBalloon() {
        $("#balloon").css({
            "width": size + "px",
            "height": size + "px",
            "background-color": colors[colorIndex]
        });
    }

    $("#balloon").click(function() {
        size += 10;
        colorIndex = (colorIndex + 1) % 3;
        if (size > 420) {
            size = 200;
        }
        updateBalloon();
    });

    $("#balloon").mouseleave(function() {
        if (size > 200) {
            size -= 5;
        }
        colorIndex = (colorIndex - 1 + 3) % 3;
        updateBalloon();
    });
});
