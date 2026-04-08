let records = JSON.parse(localStorage.getItem('vetRecords')) || [];

function saveRecords() {
    localStorage.setItem('vetRecords', JSON.stringify(records));
}

function displayRecords() {
    const list = document.getElementById('recordsList');
    if (!list) return;
    list.innerHTML = '';

    records.forEach((record, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>🐕 ${record.petName} (хозяин: ${record.ownerName}) — ${record.service} — ${record.date}</span>
            <button class="delete-btn" data-index="${index}">Удалить</button>
        `;
        list.appendChild(li);
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.getAttribute('data-index');
            records.splice(index, 1);
            saveRecords();
            displayRecords();
        });
    });
}

const form = document.getElementById('appointmentForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const petName = document.getElementById('petName').value.trim();
        const ownerName = document.getElementById('ownerName').value.trim();
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;

        if (petName && ownerName && service && date) {
            records.push({ petName, ownerName, service, date });
            saveRecords();
            displayRecords();

            document.getElementById('petName').value = '';
            document.getElementById('ownerName').value = '';
            document.getElementById('date').value = '';
        }
    });
}

displayRecords();