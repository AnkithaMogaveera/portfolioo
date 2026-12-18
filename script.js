
// JavaScript and jQuery functionality

$(document).ready(function() {

    // Display current year
    $("#year").text(new Date().getFullYear());

    // Display current date
    $("#today").text(new Date().toLocaleDateString());

    // Smooth hover effect for navigation
    $("nav a").hover(
        function() {
            $(this).css("transition", "0.3s");
        },
        function() {
            $(this).css("transition", "0.3s");
        }
    );

    // Welcome message in browser console
    console.log("Welcome to My Portfolio Website!");

});
