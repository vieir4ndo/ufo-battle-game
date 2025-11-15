window.onload = function () {
    const menuUrl = AppConfig.MENU_URL;

    const saveBtn = document.getElementById('saveBtn');
    const backBtn = document.getElementById('backBtn');
    const status = document.getElementById('status');

    const ufoCountEl = document.getElementById('ufoCount');
    const gameTimeEl = document.getElementById('gameTime');

    function loadSettings() {
        try {
            const rawSettings = localStorage.getItem('ufo_settings');
            if (!rawSettings) {
                ufoCountEl.value = AppConfig.DEFAULT_UFOS;
                gameTimeEl.value = AppConfig.DEFAULT_GAME_TIME;
                return;
            };

            const settings = JSON.parse(rawSettings);

            ufoCountEl.value = (settings.ufoCount) ? settings.ufoCount : AppConfig.DEFAULT_UFOS;
            gameTimeEl.value = (settings.gameTime) ? settings.gameTime : AppConfig.DEFAULT_GAME_TIME;

        } catch (e) {
            console.warn('Error loading settings', e);
        }
    }

    function saveSettings() {

        const settings = {
            ufoCount: Number(ufoCountEl.value) || AppConfig.DEFAULT_UFOS,
            gameTime: Number(gameTimeEl.value) || AppConfig.DEFAULT_GAME_TIME
        };
        try {
            localStorage.setItem('ufo_settings', JSON.stringify(settings));
            status.innerText = 'Configuraciones guardadas.';
            loadSettings();
            setTimeout(() => { status.innerText = ''; }, 1500);
        } catch (e) {
            console.warn('Error saving settings', e);
            status.innerText = 'Error al guardar las configuraciones.';
        }
    }

    saveBtn.addEventListener('click', saveSettings);
    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });

    loadSettings();
};