
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("resetPasswordForm");
    const password = document.getElementById("newPassword");
    const confirm = document.getElementById("confirmPassword");

    const message = document.getElementById("resetMessage");
    const submit = document.getElementById("resetSubmit");
    const showPasswords = document.getElementById("showPasswords");

    const token = new URLSearchParams(
        window.location.search
    ).get("token");


    // ПОВІДОМЛЕННЯ

    function showMessage(text, type = "error") {

        message.textContent = text;
        message.className = `login-message ${type}`;
        message.hidden = false;

    }


    // ПЕРЕВІРКА НАЯВНОСТІ ТОКЕНА

    if (!token) {

        form.hidden = true;

        showMessage(
            "Посилання для відновлення пароля недійсне. Запросіть нове посилання на сторінці входу."
        );

        return;

    }


    // ПОКАЗАТИ АБО ПРИХОВАТИ ПАРОЛІ

    showPasswords.addEventListener("change", () => {

        const type = showPasswords.checked
            ? "text"
            : "password";

        password.type = type;
        confirm.type = type;

    });


    // ЗБЕРЕЖЕННЯ НОВОГО ПАРОЛЯ

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (!password.value || !confirm.value) {

            showMessage("Заповніть усі поля.");
            return;

        }

        if (password.value !== confirm.value) {

            showMessage("Паролі не збігаються.");
            return;

        }

        message.hidden = true;
        submit.disabled = true;

        submit.querySelector("span").textContent =
            "Зберігаємо пароль...";


        try {

            const response = await fetch("/api/reset-password", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    token,
                    password: password.value
                })

            });

            const data = await response.json();

            if (!response.ok || !data.success) {

                showMessage(
                    data.message ||
                    "Не вдалося змінити пароль."
                );

                return;

            }

            sessionStorage.removeItem("sleepMetricsUser");

            form.reset();
            form.hidden = true;

            showMessage(
                "Пароль успішно змінено! Тепер ви можете увійти до свого акаунту.",
                "success"
            );

            setTimeout(() => {

                window.location.replace("login.html");

            }, 2500);


        } catch (error) {

            showMessage(
                "Не вдалося зв'язатися із сервером."
            );

        } finally {

            submit.disabled = false;

            submit.querySelector("span").textContent =
                "Зберегти новий пароль";

        }

    });

});
