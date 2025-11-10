document.addEventListener('DOMContentLoaded', () => {
    const apiUrl = 'http://wd.etsisi.upm.es:10000/users/login';
    const menuUrl = '../index.html';

    // Page elements
    const loginBtn = document.getElementById('loginBtn');
    const backBtn = document.getElementById('backBtn');
    const status = document.getElementById('status');

    // Form fields
    const usernameEl = document.getElementById('username');
    const passwordEl = document.getElementById('password');

    /**
     * Handles the user login process.
     */
    async function loginUser() {
        const username = usernameEl.value;
        const password = passwordEl.value;

        // --- Basic Validations ---
        if (!username || !password) {
            status.innerText = 'Por favor, rellene todos los campos.';
            return;
        }

        // --- API Request ---
        status.innerText = 'Iniciando sesión...';
        loginBtn.disabled = true;

        try {
            const response = await fetch(`${apiUrl}?username=${username}&password=${password}`, {
                method: 'GET',
            });

            if (response.status === 200) {
                const token = response.headers.get('Location');
                if (token) {
                    // Store the token (e.g., in localStorage or sessionStorage)
                    localStorage.setItem('authToken', token);
                    status.innerText = '¡Inicio de sesión exitoso! Redirigiendo al menú...';
                    setTimeout(() => {
                        window.location.href = menuUrl;
                    }, 2000);
                } else {
                    status.innerText = 'Error: No se recibió el token de autenticación.';
                }
            } else if (response.status === 400) {
                status.innerText = 'Error: Faltan datos en la solicitud.';
            } else if (response.status === 401) {
                status.innerText = 'Error: Credenciales inválidas.';
            } else {
                status.innerText = `Error inesperado: ${response.status}`;
            }

        } catch (error) {
            console.error('Login failed:', error);
            status.innerText = 'Error de conexión. No se pudo iniciar sesión.';
        } finally {
            loginBtn.disabled = false;
        }
    }

    // --- Event Listeners ---
    loginBtn.addEventListener('click', loginUser);
    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });
});