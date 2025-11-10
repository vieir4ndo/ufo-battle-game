document.addEventListener('DOMContentLoaded', () => {
    const apiUrl = 'http://wd.etsisi.upm.es:10000/users';
    const menuUrl = '../index.html';

    // Page elements
    const registerBtn = document.getElementById('registerBtn');
    const backBtn = document.getElementById('backBtn');
    const status = document.getElementById('status');

    // Form fields
    const usernameEl = document.getElementById('username');
    const emailEl = document.getElementById('email');
    const passwordEl = document.getElementById('password');
    const passwordRepeatEl = document.getElementById('passwordRepeat');

    /**
     * Handles the user registration process.
     */
    async function registerUser() {
        const username = usernameEl.value;
        const email = emailEl.value;
        const password = passwordEl.value;
        const passwordRepeat = passwordRepeatEl.value;

        // --- Basic Validations ---
        if (!username || !email || !password) {
            status.innerText = 'Por favor, rellene todos los campos.';
            return;
        }

        if (password !== passwordRepeat) {
            status.innerText = 'Las contraseñas no coinciden.';
            return;
        }

        if (username.length > 8) {
            status.innerText = 'El nombre de usuario no puede tener más de 8 caracteres.';
            return;
        }

        // --- API Request ---
        status.innerText = 'Registrando...';
        registerBtn.disabled = true;

        const formData = new FormData();
        formData.append('username', username);
        formData.append('email', email);
        formData.append('password', password);

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                body: formData,
            });

            if (response.status === 201) {
                status.innerText = '¡Usuario creado con éxito! Redirigiendo al menu...';
                setTimeout(() => {
                    window.location.href = menuUrl;
                }, 2000);
            } else if (response.status === 400) {
                status.innerText = 'Error: Faltan datos en la solicitud.';
            } else if (response.status === 409) {
                status.innerText = 'Error: El nombre de usuario ya existe.';
            } else if (response.status === 500) {
                status.innerText = 'Error del servidor. Inténtelo de nuevo más tarde.';
            } else {
                status.innerText = `Error inesperado: ${response.status}`;
            }

        } catch (error) {
            console.error('Registration failed:', error);
            status.innerText = 'Error de conexión. No se pudo completar el registro.';
        } finally {
            registerBtn.disabled = false;
        }
    }

    // --- Event Listeners ---
    registerBtn.addEventListener('click', registerUser);
    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });
});