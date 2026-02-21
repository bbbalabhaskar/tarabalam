// Tarabalam Calculator Logic

// Tarabalam matrix - row is birth star group, column is day star group
const tarabalamMatrix = [
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [9, 1, 2, 3, 4, 5, 6, 7, 8],
    [8, 9, 1, 2, 3, 4, 5, 6, 7],
    [7, 8, 9, 1, 2, 3, 4, 5, 6],
    [6, 7, 8, 9, 1, 2, 3, 4, 5],
    [5, 6, 7, 8, 9, 1, 2, 3, 4],
    [4, 5, 6, 7, 8, 9, 1, 2, 3],
    [3, 4, 5, 6, 7, 8, 9, 1, 2],
    [2, 3, 4, 5, 6, 7, 8, 9, 1]
];

// Tarabalam interpretation
const tarabalamInfo = {
    1: { planet: 'శని', name: 'జన్మ', result: 'మంచిది కాదు', category: 'bad' },
    2: { planet: 'గురు', name: 'సంపత', result: 'చాలా మంచిది', category: 'very-good' },
    3: { planet: 'కుజ', name: 'విపత్', result: 'చెడ్డది', category: 'bad' },
    4: { planet: 'రవి', name: 'క్షేమ', result: 'మంచిది', category: 'good' },
    5: { planet: 'రాహు', name: 'ప్రత్యక', result: 'మంచిది కాదు', category: 'bad' },
    6: { planet: 'శుక్ర', name: 'సాధన', result: 'చాలా మంచిది', category: 'very-good' },
    7: { planet: 'బుధ', name: 'నైధన', result: 'పూర్తిగా చెడ్డది', category: 'totally-bad' },
    8: { planet: 'చంద్ర', name: 'మిత్ర', result: 'మంచిది', category: 'good' },
    9: { planet: 'కేతు', name: 'పరమిత్ర', result: 'మంచిది', category: 'good' }
};

// Star names
const starNames = [
    'అశ్విని, మాఘ, మూల',
    'భరణి, పూర్వఫల్గుణి, పూర్వాషాఢ',
    'కృత్తిక, ఉత్తరఫల్గుణి, ఉత్తరాషాఢ',
    'రోహిణి, హస్త, శ్రవణ',
    'మృగశిర, చిత్ర, ధనిష్ట',
    'ఆర్ద్ర, స్వాతి, శతభిష',
    'పునర్వసు, విశాఖ, పూర్వాభాద్ర',
    'పుష్య, అనురాధ, ఉత్తరాభాద్ర',
    'ఆశ్లేష, జ్యేష్ఠ, రేవతి'
];

// State
let persons = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Ensure dayStar is set to empty by default
    document.getElementById('dayStar').value = '';

    document.getElementById('addPersonBtn').addEventListener('click', addPerson);
    document.getElementById('calculateBtn').addEventListener('click', calculateTarabalam);

    // Add first person by default
    addPerson();

    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed'));
    }
}

function addPerson() {
    const personId = Date.now();
    const person = {
        id: personId,
        birthStar: ''
    };

    persons.push(person);
    updatePersonsDisplay();
}

function removePerson(personId) {
    persons = persons.filter(p => p.id !== personId);
    updatePersonsDisplay();
}

function updatePersonsDisplay() {
    const container = document.getElementById('personsList');

    if (persons.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">👤</div>
                <div class="empty-state-text">
                    ఇంకా ఎవరూ జోడించబడలేదు. ప్రారంభించడానికి 'వ్యక్తిని జోడించు' క్లిక్ చేయండి.
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = persons.map((person, idx) => `
        <div class="person-item" data-person-id="${person.id}">
            <div class="person-item-content">
                <div class="form-group">
                    <label class="form-label">వ్యక్తి ${idx + 1} - జన్మ నక్షత్రం</label>
                    <select class="select-input person-star" data-person-id="${person.id}">
                        <option value="">-- జన్మ నక్షత్రం ఎంచుకోండి --</option>
                        ${starNames.map((star, index) =>
        `<option value="${index}" ${person.birthStar === String(index) ? 'selected' : ''}>${star}</option>`
    ).join('')}
                    </select>
                </div>
            </div>
            <button class="btn btn-danger remove-person-btn" data-person-id="${person.id}">
                తొలగించు
            </button>
        </div>
    `).join('');

    // Add event listeners
    container.querySelectorAll('.person-star').forEach(select => {
        select.addEventListener('change', (e) => {
            const personId = parseInt(e.target.dataset.personId);
            const person = persons.find(p => p.id === personId);
            if (person) person.birthStar = e.target.value;
        });
    });

    container.querySelectorAll('.remove-person-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const personId = parseInt(e.target.dataset.personId);
            removePerson(personId);
        });
    });
}

function calculateTarabalam() {
    const dayStar = document.getElementById('dayStar').value;

    // Validation
    if (!dayStar) {
        alert('దయచేసి రోజు నక్షత్రం ఎంచుకోండి!');
        return;
    }

    if (persons.length === 0) {
        alert('దయచేసి కనీసం ఒక వ్యక్తిని జోడించండి!');
        return;
    }

    // Validate all persons have birth star selected
    const invalidPersons = persons.filter(p => p.birthStar === '');
    if (invalidPersons.length > 0) {
        alert('దయచేసి అందరికీ జన్మ నక్షత్రం ఎంచుకోండి!');
        return;
    }

    // Calculate results
    const results = persons.map(person => {
        const birthStarIndex = parseInt(person.birthStar);
        const dayStarIndex = parseInt(dayStar);
        const tarabalamNumber = tarabalamMatrix[birthStarIndex][dayStarIndex];
        const tarabalamData = tarabalamInfo[tarabalamNumber];

        return {
            birthStar: starNames[birthStarIndex],
            dayStar: starNames[dayStarIndex],
            number: tarabalamNumber,
            ...tarabalamData
        };
    });

    displayResults(results);
}

function displayResults(results) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContainer = document.getElementById('results');

    resultsContainer.innerHTML = results.map((result, idx) => `
        <div class="result-item">
            <div class="result-person-name">${result.birthStar}</div>
            <div class="result-details">
                <div class="result-detail">
                    <span class="result-label">రోజు నక్షత్రం</span>
                    <span class="result-value">${result.dayStar}</span>
                </div>
                <div class="result-detail">
                    <span class="result-label">తారాబలం సంఖ్య</span>
                    <span class="result-value">${result.number}</span>
                </div>
                <div class="result-detail">
                    <span class="result-label">గ్రహం</span>
                    <span class="result-value">${result.planet}</span>
                </div>
                <div class="result-detail">
                    <span class="result-label">పేరు</span>
                    <span class="result-value">${result.name}</span>
                </div>
            </div>
            <span class="result-badge ${result.category}">${result.result}</span>
        </div>
    `).join('');

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
