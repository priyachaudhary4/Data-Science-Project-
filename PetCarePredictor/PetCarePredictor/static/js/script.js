let currentScreen = 1;

// Show initial screen
document.getElementById('screen1').classList.add('active');

// Navigation functions
function nextScreen(screenNumber) {
    document.getElementById(`screen${currentScreen}`).classList.remove('active');
    currentScreen = screenNumber;
    document.getElementById(`screen${currentScreen}`).classList.add('active');
}

function prevScreen(screenNumber) {
    document.getElementById(`screen${currentScreen}`).classList.remove('active');
    currentScreen = screenNumber;
    document.getElementById(`screen${currentScreen}`).classList.add('active');
}

// Advice data
const adviceData = {
    Diet: [
        "Feed your pet a balanced diet with proteins and vitamins.",
        "Avoid overfeeding and maintain a healthy weight.",
        "Provide fresh water daily."
    ],
    Exercise: [
        "Take your pet for daily walks.",
        "Play interactive games to keep them active.",
        "Ensure enough outdoor time for sunlight and fresh air."
    ],
    Medical: [
        "Schedule regular checkups with a vet.",
        "Keep vaccinations up-to-date.",
        "Monitor for any unusual behavior or symptoms."
    ],
    Quotes: [
        "A healthy pet is a happy pet.",
        "Pets teach us the joy of unconditional love.",
        "Caring for your pet is caring for your own happiness."
    ]
};

// Submit pet info
function submitPetInfo() {
    const petName = document.getElementById('petName').value;
    if (!petName) { alert("Please enter your pet's name!"); return; }

    const selectedRec = Array.from(document.querySelectorAll('input[name="rec"]:checked')).map(cb => cb.value);

    const petFile = document.getElementById('petImage').files[0];
    if (petFile) {
        const reader = new FileReader();
        reader.onload = function() {
            const petImageTag = `<img src="${reader.result}" alt="Pet Image">`;
            generateAdvice(petName, selectedRec, petImageTag);
        };
        reader.readAsDataURL(petFile);
    } else {
        const petImageTag = `<img src="static/images/default_pet.jpg" alt="Pet Image">`;
        generateAdvice(petName, selectedRec, petImageTag);
    }
}

// Generate advice
function generateAdvice(petName, selectedRec, petImageTag) {
    const dateTime = new Date().toLocaleString();

    // General Advice
    let generalAdviceText = `<p><strong>${petName}</strong> - ${dateTime}</p>${petImageTag}<p>General Advice:</p><ul>`;
    selectedRec.forEach(type => {
        generalAdviceText += `<li>${adviceData[type][Math.floor(Math.random() * adviceData[type].length)]}</li>`;
    });
    generalAdviceText += "</ul>";
    document.getElementById('generalAdvice').innerHTML = generalAdviceText;

    // Specific Advice
    let suggestionsHTML = petImageTag + "<ul>";
    selectedRec.forEach(type => {
        suggestionsHTML += `<li><strong>${type} Advice:</strong> ${adviceData[type].join(", ")}</li>`;
    });
    suggestionsHTML += `</ul><p>${dateTime}</p>`;
    document.getElementById('adviceSuggestions').innerHTML = suggestionsHTML;

    // Final Advice + Quotes
    let finalHTML = petImageTag + "<ul>";
    selectedRec.forEach(type => {
        finalHTML += `<li><strong>${type} Advice:</strong> ${adviceData[type].join(", ")}</li>`;
    });
    finalHTML += "</ul><h4>Quotes:</h4><ul>";
    adviceData.Quotes.forEach(q => finalHTML += `<li>${q}</li>`);
    finalHTML += `</ul><p>${dateTime}</p>`;
    document.getElementById('finalAdvice').innerHTML = finalHTML;

    nextScreen(4);
}

// Save prediction
function savePrediction() {
    const petName = document.getElementById('petName').value;
    const petAge = document.getElementById('petAge').value;
    const petBreed = document.getElementById('petBreed').value;

    const prediction = {
        name: petName,
        age: petAge,
        breed: petBreed,
        timestamp: new Date().toLocaleString()
    };

    let allPredictions = JSON.parse(localStorage.getItem('predictions') || '[]');
    allPredictions.push(prediction);
    localStorage.setItem('predictions', JSON.stringify(allPredictions));

    alert("Prediction saved!");
}
