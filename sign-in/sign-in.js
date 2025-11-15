window.onload = function(){
    const apiUrl = `${AppConfig.API_BASE_URL}/users/login`;
    const menuUrl = AppConfig.MENU_URL;

    const loginBtn = document.getElementById('loginBtn');
    const backBtn = document.getElementById('backBtn');
    const backLogoutBtn = document.getElementById('backLogoutBtn');
    const status = document.getElementById('status');
    const logoutBtn = document.getElementById('logoutBtn');
    const form = document.getElementById('sign-in-form');
    const logoutForm = document.getElementById('logout-form');

    const usernameEl = document.getElementById('username');
    const passwordEl = document.getElementById('password');

    async function loginUser() {
        const username = usernameEl.value;
        const password = passwordEl.value;

        if (!username || !password) {
            status.innerText = 'Por favor, rellene todos los campos.';
            return;
        }

        status.innerText = 'Iniciando sesión...';
        loginBtn.disabled = true;

        try {
           const response = await fetch(`${apiUrl}?username=${username}&password=${password}`, {
                method: 'GET',
            });

            if (response.status === 200) {
                const token = response.headers.get('Authorization');
                if (token) {
                    // Store the token in session storage
                    sessionStorage.setItem('authToken', token);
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
    
    function checkAuthStatus() {
        const token = sessionStorage.getItem('authToken');
        if (token) {
            form.style.display = 'none';
        } else {
            logoutForm.style.display = 'none';
        }
    }

    loginBtn.addEventListener('click', loginUser);
    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });
    backLogoutBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('authToken');
        window.location.reload();
    });

    checkAuthStatus();
};