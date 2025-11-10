document.addEventListener('DOMContentLoaded', () => {
    // Main menu path
    const menuUrl = '../index.html';

    // Page elements
    const saveBtn = document.getElementById('saveBtn');
    const backBtn = document.getElementById('backBtn');
    const status = document.getElementById('status');

    // Form fields
    const ufoCountEl = document.getElementById('ufoCount');
    const gameTimeEl = document.getElementById('gameTime');

    /**
     * Loads saved settings from localStorage into the form.
     */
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

    /**
     * Saves the current form settings to localStorage.
     */
    function saveSettings() {
        const settings = {
            ufoCount: Number(ufoCountEl.value) || 1,
            gameTime: Number(gameTimeEl.value) || 60,
        };
        try {
            localStorage.setItem('ufo_settings', JSON.stringify(settings));
            status.innerText = 'Configuraciones guardadas.';
            setTimeout(() => { status.innerText = ''; }, 1500);
        } catch (e) {
            console.warn('Error saving settings', e);
            status.innerText = 'Error al guardar las configuraciones.';
        }
    }

    // --- Event Listeners ---
    saveBtn.addEventListener('click', saveSettings);
    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });

    // Initialize
    loadSettings();
});