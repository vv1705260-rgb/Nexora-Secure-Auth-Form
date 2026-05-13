/* =========================================
   SELECT ELEMENTS
========================================= */

const form =
    document.getElementById("authForm");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const phoneInput =
    document.getElementById("phone");

const passwordInput =
    document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const strengthFill =
    document.getElementById("strengthFill");

const strengthText =
    document.getElementById("strengthText");

const successModal =
    document.getElementById("successModal");

const closeModal =
    document.getElementById("closeModal");

const submitBtn =
    document.getElementById("submitBtn");

const btnLoader =
    document.getElementById("btnLoader");

const btnText =
    document.getElementById("btnText");

const loader

/* =========================================
   PAGE LOADER
========================================= */

window.addEventListener("load", () => {

    const loaderWrapper =
        document.getElementById(
            "loaderWrapper"
        );

    setTimeout(() => {

        loaderWrapper.style.opacity = "0";

        loaderWrapper.style.visibility = "hidden";

    }, 1800);

});


/* =========================================
   PARTICLE BACKGROUND
========================================= */

const particles =
    document.querySelector(".particles");

for (let i = 0; i < 70; i++) {

    const particle =
        document.createElement("span");

    particle.style.width =
        Math.random() * 5 + 2 + "px";

    particle.style.height =
        particle.style.width;

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.top =
        Math.random() * 100 + "%";

    particle.style.position = "absolute";

    particle.style.borderRadius = "50%";

    particle.style.background =
        "rgba(255,255,255,0.4)";

    particle.style.animation =
        `floating ${
            Math.random() * 10 + 5
        }s linear infinite`;

    particles.appendChild(particle);

}


/* =========================================
   INPUT VALIDATION
========================================= */

function showError(input, message) {

    const inputGroup =
        input.parentElement;

    const error =
        inputGroup.querySelector(".error");

    error.innerText = message;

    input.style.borderColor =
        "#ef4444";

    inputGroup.classList.add("shake");

}

function showSuccess(input) {

    const inputGroup =
        input.parentElement;

    const error =
        inputGroup.querySelector(".error");

    error.innerText = "";

    input.style.borderColor =
        "#22c55e";

    inputGroup.classList.remove("shake");

}


/* =========================================
   NAME VALIDATION
========================================= */

function validateName() {

    const name =
        nameInput.value.trim();

    if (name === "") {

        showError(
            nameInput,
            "Full name is required"
        );

        return false;

    }

    if (name.length < 3) {

        showError(
            nameInput,
            "Name must be at least 3 characters"
        );

        return false;

    }

    showSuccess(nameInput);

    return true;

}


/* =========================================
   EMAIL VALIDATION
========================================= */

function validateEmail() {

    const email =
        emailInput.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError(
            emailInput,
            "Email is required"
        );

        return false;

    }

    if (!emailPattern.test(email)) {

        showError(
            emailInput,
            "Invalid email format"
        );

        return false;

    }

    showSuccess(emailInput);

    return true;

}


/* =========================================
   PHONE VALIDATION
========================================= */

function validatePhone() {

    const phone =
        phoneInput.value.trim();

    const phonePattern =
        /^[0-9]{10}$/;

    if (phone === "") {

        showError(
            phoneInput,
            "Phone number is required"
        );

        return false;

    }

    if (!phonePattern.test(phone)) {

        showError(
            phoneInput,
            "Enter valid 10 digit number"
        );

        return false;

    }

    showSuccess(phoneInput);

    return true;

}


/* =========================================
   PASSWORD VALIDATION
========================================= */

function validatePassword() {

    const password =
        passwordInput.value.trim();

    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (password === "") {

        showError(
            passwordInput,
            "Password is required"
        );

        return false;

    }

    if (!strongPassword.test(password)) {

        showError(
            passwordInput,
            "Use uppercase, lowercase, number & symbol"
        );

        return false;

    }

    showSuccess(passwordInput);

    return true;

}


/* =========================================
   PASSWORD STRENGTH
========================================= */

passwordInput.addEventListener(
    "input",
    () => {

        const password =
            passwordInput.value;

        let strength = 0;

        if (password.length >= 8)
            strength++;

        if (/[A-Z]/.test(password))
            strength++;

        if (/[0-9]/.test(password))
            strength++;

        if (/[@$!%*?&]/.test(password))
            strength++;

        switch (strength) {

            case 1:

                strengthFill.style.width =
                    "25%";

                strengthFill.style.background =
                    "#ef4444";

                strengthText.innerText =
                    "Weak Password";

                break;

            case 2:

                strengthFill.style.width =
                    "50%";

                strengthFill.style.background =
                    "#f59e0b";

                strengthText.innerText =
                    "Medium Password";

                break;

            case 3:

                strengthFill.style.width =
                    "75%";

                strengthFill.style.background =
                    "#06b6d4";

                strengthText.innerText =
                    "Strong Password";

                break;

            case 4:

                strengthFill.style.width =
                    "100%";

                strengthFill.style.background =
                    "#22c55e";

                strengthText.innerText =
                    "Very Strong Password";

                break;

            default:

                strengthFill.style.width =
                    "0%";

                strengthText.innerText =
                    "Password Strength";

        }

    }
);


/* =========================================
   PASSWORD TOGGLE
========================================= */

togglePassword.addEventListener(
    "click",
    () => {

        const type =
            passwordInput.getAttribute(
                "type"
            ) === "password"
                ? "text"
                : "password";

        passwordInput.setAttribute(
            "type",
            type
        );

        togglePassword.innerHTML =
            type === "password"
                ? `<i class="fa-solid fa-eye"></i>`
                : `<i class="fa-solid fa-eye-slash"></i>`;

    }
);


/* =========================================
   REAL TIME VALIDATION
========================================= */

nameInput.addEventListener(
    "keyup",
    validateName
);

emailInput.addEventListener(
    "keyup",
    validateEmail
);

phoneInput.addEventListener(
    "keyup",
    validatePhone
);

passwordInput.addEventListener(
    "keyup",
    validatePassword
);


/* =========================================
   FORM SUBMIT
========================================= */

form.addEventListener(
    "submit",
    (e) => {

        e.preventDefault();

        const isNameValid =
            validateName();

        const isEmailValid =
            validateEmail();

        const isPhoneValid =
            validatePhone();

        const isPasswordValid =
            validatePassword();

        const terms =
            document.getElementById(
                "terms"
            );

        if (!terms.checked) {

            alert(
                "Please accept Terms & Conditions"
            );

            return;

        }

        if (
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isPasswordValid
        ) {

            btnLoader.style.display =
                "block";

            btnText.innerText =
                "Creating Account...";

            submitBtn.disabled = true;

            setTimeout(() => {

                btnLoader.style.display =
                    "none";

                btnText.innerText =
                    "Account Created";

                successModal.classList.add(
                    "active"
                );

                form.reset();

                strengthFill.style.width =
                    "0%";

                strengthText.innerText =
                    "Password Strength";

                submitBtn.disabled = false;

            }, 2500);

        }

    }
);


/* =========================================
   CLOSE MODAL
========================================= */

closeModal.addEventListener(
    "click",
    () => {

        successModal.classList.remove(
            "active"
        );

        btnText.innerText =
            "Create Account";

    }
);


/* =========================================
   CURSOR GLOW EFFECT
========================================= */

const cursorGlow =
    document.querySelector(
        ".cursor-glow"
    );

document.addEventListener(
    "mousemove",
    (e) => {

        cursorGlow.style.left =
            e.clientX + "px";

        cursorGlow.style.top =
            e.clientY + "px";

    }
);


/* =========================================
   AUTO EMAIL SUGGESTION
========================================= */

emailInput.addEventListener(
    "blur",
    () => {

        const email =
            emailInput.value;

        if (
            email.includes("@gamil.com")
        ) {

            showError(
                emailInput,
                "Did you mean gmail.com?"
            );

        }

    }
);


/* =========================================
   SHAKE ANIMATION STYLE
========================================= */

const style =
    document.createElement("style");

style.innerHTML = `

.shake {

    animation: shake 0.3s linear;

}

@keyframes shake {

    0% { transform: translateX(0); }

    25% { transform: translateX(-5px); }

    50% { transform: translateX(5px); }

    75% { transform: translateX(-5px); }

    100% { transform: translateX(0); }

}

@keyframes floating {

    0% {

        transform: translateY(0);

        opacity: 0.2;

    }

    50% {

        transform: translateY(-20px);

        opacity: 1;

    }

    100% {

        transform: translateY(0);

        opacity: 0.2;

    }

}

`;

document.head.appendChild(style);


/* =========================================
   AI ASSISTANT TIPS
========================================= */

const assistantText =
    document.querySelector(
        ".assistant-box span"
    );

const tips = [

    "AI Tip: Use strong passwords for better security.",

    "AI Tip: Never share your login credentials.",

    "AI Tip: Add symbols & numbers to strengthen passwords.",

    "AI Tip: Use a valid professional email address."

];

let tipIndex = 0;

setInterval(() => {

    tipIndex++;

    if (tipIndex >= tips.length) {

        tipIndex = 0;

    }

    assistantText.innerText =
        tips[tipIndex];

}, 4000);


/* =========================================
   ENTER KEY SUBMISSION
========================================= */

document.addEventListener(
    "keydown",
    (e) => {

        if (
            e.key === "Enter"
        ) {

            const active =
                document.activeElement;

            if (
                active.tagName === "INPUT"
            ) {

                validateName();
                validateEmail();
                validatePhone();
                validatePassword();

            }

        }

    }
);


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "🚀 Nexora Secure AI Loaded Successfully"
);
