window.onload = function(){
    const menuUrl = AppConfig.MENU_URL;

    const saveBtn = document.getElementById('saveBtn');
    const backBtn = document.getElementById('backBtn');
    const status = document.getElementById('status');

    const ufoCountEl = document.getElementById('ufoCount');
    const gameTimeEl = document.getElementById('gameTime');

    function loadSettings() {
        try {
            const rawSettings = localStorage.getItem('ufo_settings');
            if (!rawSettings) return;

            const settings = JSON.parse(rawSettings);
            if (settings.ufoCount) ufoCountEl.value = settings.ufoCount;
            if (settings.gameTime) gameTimeEl.value = settings.gameTime;

        } catch (e) {
            console.warn('Error loading settings', e);
        }
    }

    function saveSettings() {

        const settings = {
            ufoCount: Number(ufoCountEl.value) || 5,
            gameTime: Number(gameTimeEl.value) || 60,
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