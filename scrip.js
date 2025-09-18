document.addEventListener('DOMContentLoaded', () => {

    const featuresGrid = document.querySelector('.features-grid');
    const toolSections = document.querySelectorAll('.tool-section');
    const journalEntry = document.getElementById('journal-entry');
    const saveButton = document.getElementById('save-button');
    const journalDisplay = document.getElementById('journal-entry-display');
    const welcomeMessage = document.getElementById('welcome-message');

    // --- Dynamic Welcome Message ---
    const currentTime = new Date();
    const currentHour = currentTime.getHours();
    let greeting;
    if (currentHour < 12) {
        greeting = "Good Morning!";
    } else if (currentHour < 18) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }
    welcomeMessage.textContent = greeting;

    // --- Journal and Timer Logic ---
    const savedEntry = localStorage.getItem('maanas-setu-journal');
    if (savedEntry) {
        journalDisplay.innerHTML = `<strong>Your Last Entry:</strong><br>${savedEntry.replace(/\n/g, '<br>')}`;
    }

    saveButton.addEventListener('click', () => {
        if (journalEntry.value.trim() !== '') {
            localStorage.setItem('maanas-setu-journal', journalEntry.value);
            journalDisplay.innerHTML = `<strong>Your Entry Saved!</strong><br>${journalEntry.value.replace(/\n/g, '<br>')}`;
            journalEntry.value = '';
            alert('Your journal entry has been saved!');
        } else {
            alert('Please write something before saving.');
        }
    });

    featuresGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.feature-card');
        if (card) {
            const featureId = card.getAttribute('data-feature');
            const targetSection = document.getElementById(featureId);

            toolSections.forEach(section => {
                section.classList.add('hidden');
            });

            if (targetSection) {
                targetSection.classList.remove('hidden');
            }
        }
    });

    const startButton = document.getElementById('start-timer');
    const pauseButton = document.getElementById('pause-timer');
    const resetButton = document.getElementById('reset-timer');
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');
    let totalSeconds = 25 * 60;
    let interval;

    function updateTimerDisplay() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        minutesDisplay.textContent = String(minutes).padStart(2, '0');
        secondsDisplay.textContent = String(seconds).padStart(2, '0');
    }

    function startTimer() {
        if (interval) return;
        interval = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(interval);
                alert("Time's up! Take a break.");
                return;
            }
            totalSeconds--;
            updateTimerDisplay();
        }, 1000);
    }

    function pauseTimer() {
        clearInterval(interval);
        interval = null;
    }

    function resetTimer() {
        clearInterval(interval);
        interval = null;
        totalSeconds = 25 * 60;
        updateTimerDisplay();
    }

    startButton.addEventListener('click', startTimer);
    pauseButton.addEventListener('click', pauseTimer);
    resetButton.addEventListener('click', resetTimer);

    updateTimerDisplay();
});