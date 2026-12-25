
document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const showPasswordBtn = document.getElementById("showPasswordBtn");
    const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");

    const messageBox = document.getElementById("loginMessage");
    const submitButton = document.getElementById("loginSubmit");


    // Показать / скрыть пароль

    showPasswordBtn.addEventListener("click", () => {

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        showPasswordBtn.textContent = isPassword
            ? "Сховати"
            : "Показати";

    });


    // Показать сообщение

    function showMessage(message, type = "error") {

        messageBox.textContent = message;

        messageBox.className = `login-message ${type}`;

        messageBox.hidden = false;

    }


 
// ==========================================
// ВІДНОВЛЕННЯ ПАРОЛЯ
// ==========================================

forgotPasswordBtn.addEventListener("click", async () => {

    const email = emailInput.value.trim().toLowerCase();

    if (!email || !emailInput.checkValidity()) {

        showMessage(
            "Введіть коректну електронну пошту для відновлення пароля.",
            "info"
        );

        emailInput.focus();

        return;

    }

    messageBox.hidden = true;

    forgotPasswordBtn.disabled = true;
    forgotPasswordBtn.textContent = "Надсилаємо...";


    try {

        const response = await fetch("/api/forgot-password", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email
            })

        });


        const data = await response.json();


        if (!response.ok || !data.success) {

            showMessage(
                data.message ||
                "Не вдалося надіслати запит. Спробуйте пізніше."
            );

            return;

        }


        showMessage(
            "Якщо обліковий запис існує, ми надішлемо лист для відновлення пароля. Перевірте свою пошту та папку «Спам».",
            "success"
        );


    } catch (error) {

        console.error("Password recovery error:", error);

        showMessage(
            "Не вдалося зв'язатися із сервером. Спробуйте пізніше."
        );


    } finally {

        forgotPasswordBtn.disabled = false;
        forgotPasswordBtn.textContent = "Забули пароль?";

    }

});


// ==========================================
// АВТОРИЗАЦІЯ КОРИСТУВАЧА
// ==========================================

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;


    // ПЕРЕВІРКА ПОЛІВ

    if (!email || !password) {

        showMessage("Заповніть усі поля.");

        return;

    }

    if (!emailInput.checkValidity()) {

        showMessage("Введіть коректну електронну пошту.");

        emailInput.focus();

        return;

    }


    // БЛОКУВАННЯ КНОПКИ ВХОДУ

    messageBox.hidden = true;

    submitButton.disabled = true;

    submitButton.querySelector("span").textContent =
        "Виконуємо вхід...";


    try {

        const response = await fetch("/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });


        const data = await response.json();


        // ПЕРЕВІРКА ВІДПОВІДІ СЕРВЕРА

        if (!response.ok || !data.success) {

            showMessage(
                data.message ||
                "Невірна електронна пошта або пароль."
            );

            return;

        }


        // ЗБЕРЕЖЕННЯ ДАНИХ КОРИСТУВАЧА

        if (data.user) {

            sessionStorage.setItem(

                "sleepMetricsUser",

                JSON.stringify(data.user)

            );

        }


        // УСПІШНИЙ ВХІД

        showMessage(
            "Вхід успішний! Перенаправляємо до особистого кабінету...",
            "success"
        );


        // ПЕРЕХІД ДО ОСОБИСТОГО КАБІНЕТУ

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 700);


    } catch (error) {

        console.error("Login error:", error);

        showMessage(
            "Не вдалося зв'язатися із сервером. Перевірте, чи запущений сервер."
        );


    } finally {

        submitButton.disabled = false;

        submitButton.querySelector("span").textContent =
            "Увійти до акаунту";

    }

});

});
