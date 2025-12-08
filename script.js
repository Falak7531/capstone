const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

emailInput.addEventListener("input", function () {
    if (!emailInput.value.includes("@")) {
         emailError.textContent = "Email should contain @";
        } else {
            emailError.textContent = "";
    }
});

(function () {
    const passwordInput = document.getElementById('password');
    const passError = document.getElementById('passError');

    function hasSpecialChar(s) {
        if (!s) return false;
        return /[^A-Za-z0-9]/.test(s);
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', function () {
            if (passwordInput.value === '') {
                if (passError) passError.textContent = '';
                return;
            }
            if (!hasSpecialChar(passwordInput.value)) {
                if (passError) passError.textContent = 'Password should include at least one special character.';
            } else {
                if (passError) passError.textContent = '';
            }
        });
    }
})();


let btn = document.getElementById("themebtn");
if (btn) {
    btn.addEventListener("click", function () {
        console.log(btn)
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            btn.innerText = "Dark Mode";
        } else {
            btn.innerText = "Light Mode";
        }
    });
}