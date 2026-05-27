const form = document.getElementById("registrationForm");
const message = document.getElementById("successMessage");
form.addEventListener("submit", function(event){
    event.preventDefault();
    message.style.display = "block";
    setTimeout(() => {
        message.style.display = "none";
        form.reset();
    }, 3000);
});