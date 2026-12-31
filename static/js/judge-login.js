
document.addEventListener('DOMContentLoaded', function () {

    const judgeLoginForm = document.getElementById('judgeLoginForm');
    const judgeLoginMessage = document.getElementById('judgeLoginMessage');

    judgeLoginForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        const csrfToken = document.querySelector(
            '[name=csrfmiddlewaretoken]'
        ).value;

        try {
            const response = await fetch('/api/accounts/judge-login/', {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfToken
                },

                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                judgeLoginMessage.textContent = 'Login successful! Redirecting...';
                judgeLoginMessage.style.color = 'green';

                window.location.href = '/review/';
            } else {
                judgeLoginMessage.textContent =
                    data.error || 'Judge login failed.';

                judgeLoginMessage.style.color = 'red';
            }

        } catch (error) {
            judgeLoginMessage.textContent =
                'Something went wrong. Please try again.';

            judgeLoginMessage.style.color = 'red';
        }
    });

});
