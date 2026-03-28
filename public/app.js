const statusEl = document.getElementById('status');
const tableBody = document.getElementById('table-body');

async function fetchData(url) {
    try {
        setStatus('Loading...');
        clearTable();

        const res = await fetch(url);

        if (!res.ok) {
            throw new Error('Request failed');
        }

        const data = await res.json();

        renderTable(data);

        setStatus(`Loaded ${data.length} entries`);
    } catch (error) {
        setStatus('Error loading data');
        console.error(error);
    }
}

function renderTable(entries) {
    entries.forEach((entry) => {
        const row = document.createElement('tr');

        row.innerHTML = `
      <td>${entry.rank}</td>
      <td>${entry.title}</td>
      <td>${entry.points}</td>
      <td>${entry.commentsCount}</td>
    `;

        tableBody.appendChild(row);
    });
}

function clearTable() {
    tableBody.innerHTML = '';
}

function setStatus(message) {
    statusEl.textContent = message;
}


function loadAll() {
    fetchData('/entries');
}

function loadMoreThan5() {
    fetchData('/entries/filter?type=more-than-5-words');
}

function loadLessOrEqual5() {
    fetchData('/entries/filter?type=less-or-equal-5-words');
}

loadAll();