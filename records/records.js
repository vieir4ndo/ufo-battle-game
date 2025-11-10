document.addEventListener('DOMContentLoaded', () => {
    const apiUrl = 'http://fenw.etsisi.upm.es:10000/records';
    const menuUrl = '../index.html';

    // Page elements
    const backBtn = document.getElementById('backBtn');
    const recordsList = document.getElementById('recordsList');
    const status = document.getElementById('status');

    /**
     * Fetches and displays the top 10 records.
     */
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

    /**
     * Displays the fetched records in the list.
     * @param {Array} records - An array of record objects.
     */
    function displayRecords(records) {
        recordsList.innerHTML = ''; // Clear previous records

        if (records.length === 0) {
            recordsList.innerHTML = '<p>No hay récords disponibles.</p>';
            return;
        }

        records.forEach(record => {
            const recordDate = new Date(record.recordDate).toLocaleString();
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <strong>${record.username}</strong> - Puntuación: ${record.punctuation}, 
                UFOs: ${record.ufos}, Tiempo: ${record.disposedTime}s, Fecha: ${recordDate}
            `;
            recordsList.appendChild(listItem);
        });
    }

    // --- Event Listeners ---
    backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });

    // Initial fetch when the page loads
    fetchRecords();
});