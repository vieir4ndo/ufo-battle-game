document.addEventListener('DOMContentLoaded', () => {
    // Game file path
    const baseGameUrl = 'game/index.html';
    const settingsUrl = 'settings/index.html';
    const signUpUrl = 'sign-up/index.html';
    const signInUrl = 'sign-in/index.html';
    const recordsUrl = 'records/index.html';

    // Main menu buttons
    const playBtn = document.getElementById('playBtn');
    const preferencesBtn = document.getElementById('preferencesBtn');
    const recordsBtn = document.getElementById('recordsBtn');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    /**
     * Saves settings and starts the game.
     */
    function startGame() {
        playBtn.disabled = true;
        window.location.href = baseGameUrl;
    }

    // --- Event Listeners ---
    playBtn.addEventListener('click', startGame);
    preferencesBtn.addEventListener('click', () => {
        window.location.href = settingsUrl;
    });
    recordsBtn.addEventListener('click', () => 
        window.location.href = recordsUrl
    );
    loginBtn.addEventListener('click', () => 
        window.location.href = signInUrl
    );
    registerBtn.addEventListener('click', () => {
        window.location.href = signUpUrl;
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('authToken');
        window.location.reload();
    });
});