document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('safeguardForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        // Name Validation
        const name = document.getElementById('fullName');
        if(name.value.trim() === "") {
            showError('nameError', "Name is required");
            isValid = false;
        }

        // Email Validation (Regex)
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.value)) {
            showError('emailError', "Enter a valid email");
            isValid = false;
        }

        if(isValid) {
            alert("Success! Your request has been sent.");
            form.reset();
        }
    });

    function showError(id, msg) {
        document.getElementById(id).textContent = msg;
    }
});