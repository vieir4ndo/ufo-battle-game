document.addEventListener('DOMContentLoaded', () => {
    const baseGameUrl = 'game/index.html';
    const settingsUrl = 'settings/index.html';
    const signUpUrl = 'sign-up/index.html';
    const signInUrl = 'sign-in/index.html';
    const recordsUrl = 'records/index.html';

    const playBtn = document.getElementById('playBtn');
    const preferencesBtn = document.getElementById('preferencesBtn');
    const recordsBtn = document.getElementById('recordsBtn');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    function startGame() {
        playBtn.disabled = true;
        window.location.href = baseGameUrl;
    }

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
});