const hourHand = document.querySelector('.hour-hand');
const minuteHand = document.querySelector('.minute-hand');
const secondHand = document.querySelector('.second-hand');
const digitalClock = document.querySelector('.digital-clock');
const digitalDate = document.querySelector('.digital-date');
const timezoneSelect = document.getElementById('timezone');
const clockNumbers = document.querySelector('.clock-numbers');
const clockMarks = document.querySelector('.clock-marks');

// Create clock numbers
for (let i = 1; i <= 12; i++) {
    const number = document.createElement('div');
    number.className = 'clock-number';
    number.style.transform = `rotate(${i * 30}deg)`;
    number.innerHTML = `<span style="display: inline-block; transform: rotate(-${i * 30}deg)">${i}</span>`;
    clockNumbers.appendChild(number);
}

// Create minute marks
for (let i = 0; i < 60; i++) {
    if (i % 5 !== 0) {
        const mark = document.createElement('div');
        mark.className = 'mark';
        const markContainer = document.createElement('div');
        markContainer.style.position = 'absolute';
        markContainer.style.width = '100%';
        markContainer.style.height = '100%';
        markContainer.style.transform = `rotate(${i * 6}deg)`;
        markContainer.appendChild(mark);
        clockMarks.appendChild(markContainer);
    }
}

// Detect user's timezone
const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
if (timezoneSelect.querySelector(`option[value="${userTimezone}"]`)) {
    timezoneSelect.value = userTimezone;
}

function updateClock() {
    const timezone = timezoneSelect.value;
    const now = new Date();

    const options = { timeZone: timezone };
    const formatter = new Intl.DateTimeFormat('en-US', {
        ...options,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    const parts = formatter.formatToParts(now);
    const hours = parseInt(parts.find(p => p.type === 'hour').value);
    const minutes = parseInt(parts.find(p => p.type === 'minute').value);
    const seconds = parseInt(parts.find(p => p.type === 'second').value);

    // Update analog clock with smooth transitions
    const secondDeg = (seconds / 60) * 360;
    const minuteDeg = ((minutes + seconds / 60) / 60) * 360;
    const hourDeg = ((hours % 12 + minutes / 60) / 12) * 360;

    secondHand.style.transform = `rotate(${secondDeg}deg)`;
    minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
    hourHand.style.transform = `rotate(${hourDeg}deg)`;

    // Update digital clock
    const hours12 = hours % 12 || 12;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const timeString = `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;
    digitalClock.textContent = timeString;

    // Update date
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
        ...options,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    digitalDate.textContent = dateFormatter.format(now);
}

function changeTheme(theme) {
    document.body.className = `${theme}-mode`;

    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

timezoneSelect.addEventListener('change', updateClock);

updateClock();
setInterval(updateClock, 1000);
