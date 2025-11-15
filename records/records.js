window.onload = function () {
    const apiUrl = `${AppConfig.API_BASE_URL}/records`;
    const menuUrl = AppConfig.MENU_URL;

    const backBtn = document.getElementById('backBtn');
    const recordsList = document.getElementById('records-table-container');
    const status = document.getElementById('status');

    async function fetchRecords() {
        status.innerText = 'Cargando récords...';
        try {
            const response = await fetch(apiUrl);

            if (response.status === 200) {
                const records = await response.json();
                displayRecords(records);
                status.innerText = '';
            } else {
                status.innerText = `Error al cargar récords: ${response.status}`;
            }
        } catch (error) {
            console.error('Error fetching records:', error);
            status.innerText = 'Error de conexión. No se pudieron cargar los récords.';
        }
    }

    function displayRecords(records) {
        recordsList.innerHTML = '';

        if (records.length === 0) {
            recordsList.innerHTML = '<p>No hay récords disponibles.</p>';
            return;
        }

        records.forEach(record => {
            const recordDate = new Date(record.recordDate).toLocaleString();
            const listItem = document.createElement('tr');
            listItem.innerHTML = `<td>${record.username}</td><td>${record.punctuation}</td><td>${record.ufos}</td><td>${record.disposedTime}s</td><td>${recordDate}</td>`;
            recordsList.appendChild(listItem);
        });
    }

    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });

    fetchRecords();
};