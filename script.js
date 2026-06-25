let participants = [];

const registrationForm = document.getElementById('registrationForm');
const messageBox = document.getElementById('messageBox');
const participantList = document.getElementById('participantList');
const participantCount = document.getElementById('participantCount');

registrationForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nameVal = document.getElementById('fullName').value.trim();
    const emailVal = document.getElementById('email').value.trim();
    const ageVal = document.getElementById('age').value.trim();
    const techVal = document.getElementById('technology').value;
    const termsChecked = document.getElementById('terms').checked;

    if (!nameVal) return displayMessage('Full name is required.', 'error');
    if (!emailVal.includes('@') || !emailVal.includes('.')) return displayMessage('Email is invalid.', 'error');
    if (!ageVal || Number(ageVal) <= 0) return displayMessage('Age must be greater than 0.', 'error');
    if (Number(ageVal) < 18) return displayMessage('Age must be at least 18.', 'error');
    if (!techVal) return displayMessage('Technology is selected', 'error');
    if (!termsChecked) return displayMessage('You must accept the terms.', 'error');

    const newParticipant = {
        name: nameVal,
        email: emailVal,
        age: Number(ageVal),
        technology: techVal
    };

    participants.push(newParticipant);
    
    displayMessage(`${nameVal} has been registered for the event.<br>Technology: ${techVal}<br>Age: ${ageVal}`, 'success');
    registrationForm.reset();
    renderParticipants();
});

function displayMessage(text, type) {
    messageBox.innerHTML = text;
    messageBox.className = `message ${type}`;
}

function renderParticipants() {
    participantList.innerHTML = '';
    
    participants.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${p.name}</strong> (${p.age}) - ${p.email} [${p.technology}]`;
        participantList.appendChild(li);
    });

    participantCount.textContent = participants.length;
}