const buttons = document.querySelectorAll(".buttons");
const reset = document.getElementById("reset");


// Function to change color

buttons.forEach(function(button){
    button.addEventListener("click", function(){
        document.body.style.backgroundColor = button.getAttribute("data-color");
    });
});


// Function to undo color
reset.addEventListener("click", function(){
    document.body.style.backgroundColor = "white";
});