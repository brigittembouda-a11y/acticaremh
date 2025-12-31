// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("clickBtn");

    // Add click event listener
    button.addEventListener("click", function () {
        alert("Hello! You clicked the button.");
    });
});