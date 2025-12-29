let targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 7);

const elements = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
    dateInput: document.getElementById('target-date'),
    title: document.getElementById('title')
};

// Carregar dados
if (localStorage.getItem('widgetDate')) {
    targetDate = new Date(localStorage.getItem('widgetDate'));
    elements.dateInput.value = targetDate.toISOString().split('T')[0];
}
if (localStorage.getItem('widgetTitle')) {
    elements.title.innerText = localStorage.getItem('widgetTitle');
}

function updateTarget() {
    const selectedDate = new Date(elements.dateInput.value);
    // Ajuste de fuso horário
    selectedDate.setHours(selectedDate.getHours() + selectedDate.getTimezoneOffset()/60);
    targetDate = selectedDate;
    localStorage.setItem('widgetDate', selectedDate);
}

elements.title.addEventListener('input', () => {
    localStorage.setItem('widgetTitle', elements.title.innerText);
});

function calculate() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
        Object.keys(elements).forEach(key => {
            if (elements[key] && elements[key].classList.contains('number')) {
                elements[key].innerText = "00";
            }
        });
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    elements.days.innerText = d.toString().padStart(2, '0');
    elements.hours.innerText = h.toString().padStart(2, '0');
    elements.minutes.innerText = m.toString().padStart(2, '0');
    elements.seconds.innerText = s.toString().padStart(2, '0');
}

setInterval(calculate, 1000);
calculate();