window.onload = function () {
    const apiUrl = `${AppConfig.API_BASE_URL}/records`;
    const menuUrl = AppConfig.MENU_URL;
    const gameUrl = '../game/index.html';

    const status = document.getElementById('status');
    const restartBtn = document.getElementById('restartBtn');
    const backBtn = document.getElementById('backBtn');
    const titleEl = document.getElementById('title');

    function calculateFinalScore(gameResult) {
        let divisor = 1;

        switch (gameResult.gameTime) {
            case 60:
                divisor = 1;
                break;
            case 120:
                divisor = 2;
                break;
            case 180:
                divisor = 3;
                break;
            default:
                divisor = 1;
        }

        let points = gameResult.score / divisor;

        const extraUfos = Math.max(0, gameResult.ufoCount - 1);
        const penalty = extraUfos * 50;

        points -= penalty;

        return Math.round(Math.max(0, points));
    }

    async function storeResults() {
        const gameResult = JSON.parse(localStorage.getItem('lastGameResult'));
        if (!gameResult) {
            status.innerText = 'No hay resultados de juego para guardar.';
            return;
        }

        titleEl.innerText = gameResult.victory ? '¡Victoria!' : 'Game Over';

        const token = sessionStorage.getItem('authToken');

        const finalScore = calculateFinalScore(gameResult);

        if (!token) {
            status.innerHTML = `Su puntuación fue de ${finalScore} puntos.<br />Inicie sesión para guardar sus puntos!`;
            return;
        }

        status.innerText = 'Guardando su puntuación...';

        try {

            const body = new URLSearchParams();

            body.append('punctuation', finalScore);
            body.append('ufos', gameResult.ufoCount || AppConfig.DEFAULT_UFOS);
            body.append('disposedTime', gameResult.gameTime || AppConfig.DEFAULT_GAME_TIME);

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Authorization': token,
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: body,
            });

            if (response.status === 201) {
                status.innerHTML = `Su puntuación final fue de ${finalScore} puntos.<br />¡Puntuación guardada con éxito!`;
                localStorage.removeItem('lastGameResult');
            } else {
                const errorData = await response.text();
                status.innerText = `Error al guardar puntuación: ${response.status} - ${errorData}`;
            }

        } catch (error) {
            status.innerText = 'Error de conexión. No se pudo guardar la puntuación.';
        } finally {
            sessionStorage.removeItem('lastGameResult');
            localStorage.removeItem('lastGameResult');
        }
    }

    restartBtn.addEventListener('click', () => {
        window.location.href = gameUrl;
    });

    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });

    storeResults();
};