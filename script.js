const clock = document.getElementById('clock');
const dateDisplay = document.getElementById('date');
const openAlarm = document.getElementById('openAlarm');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');
const saveAlarm = document.getElementById('saveAlarm');
const alarmList = document.getElementById('alarmList');
const themeBtn = document.getElementById('theme');
const alertBox = document.getElementById('alertBox');
const stopAlert = document.getElementById('stopAlert');
let alarms = JSON.parse(localStorage.getItem('alarms')) || [];
let themes = [
  'linear-gradient(135deg, #001F3F, #7F00FF)',
  'linear-gradient(135deg, #ff00cc, #333399)',
  'linear-gradient(135deg, #00c6ff, #0072ff)'
];
let themeIndex = 0;

// Update Clock + Date
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clock.textContent = `${h}:${m}:${s}`;
  dateDisplay.textContent = "Date of: " + now.toDateString();
  checkAlarms(`${h}:${m}`);
}
setInterval(updateClock, 1000);
updateClock();

// Theme Switch
themeBtn.onclick = () => {
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.style.background = themes[themeIndex];
};

// Popup open/close
openAlarm.onclick = () => popup.classList.remove('hidden');
closePopup.onclick = () => popup.classList.add('hidden');

// Save Alarm
saveAlarm.onclick = () => {
  const time = document.getElementById('alarmTime').value;
  const fileInput = document.getElementById('alarmSound');
  if (!time) return alert('Select time!');
  const sound = fileInput.files[0] ? URL.createObjectURL(fileInput.files[0]) : null;

  const alarm = {
    time,
    sound,
    id: Date.now(),
    active: false,
  };
  alarms.push(alarm);
  localStorage.setItem('alarms', JSON.stringify(alarms));
  renderAlarms();
  popup.classList.add('hidden');
};

// Render alarms
function renderAlarms() {
  alarmList.innerHTML = '';
  alarms.forEach(a => {
    const div = document.createElement('div');
    div.className = 'alarm-item';
    div.innerHTML = `
      <span>🕓 ${a.time}</span>
      <div>
        <button onclick="startAlarm(${a.id})">Start</button>
        <button onclick="stopAlarm(${a.id})">Stop</button>
        <button onclick="deleteAlarm(${a.id})">Delete</button>
      </div>`;
    alarmList.appendChild(div);
  });
}
renderAlarms();

// Functions
window.startAlarm = (id) => {
  const alarm = alarms.find(a => a.id === id);
  if (alarm) alarm.active = true;
  localStorage.setItem('alarms', JSON.stringify(alarms));
};

window.stopAlarm = (id) => {
  const alarm = alarms.find(a => a.id === id);
  if (alarm && alarm.audio) alarm.audio.pause();
  alarm.active = false;
  localStorage.setItem('alarms', JSON.stringify(alarms));
};

window.deleteAlarm = (id) => {
  alarms = alarms.filter(a => a.id !== id);
  localStorage.setItem('alarms', JSON.stringify(alarms));
  renderAlarms();
};

function checkAlarms(currentTime) {
  alarms.forEach(a => {
    if (a.active && a.time === currentTime) {
      if (a.sound) {
        a.audio = new Audio(a.sound);
        a.audio.play();
      }
      showAlert();
      a.active = false;
      localStorage.setItem('alarms', JSON.stringify(alarms));
    }
  });
}

// Alert popup
function showAlert() {
  alertBox.classList.remove('hidden');
}
stopAlert.onclick = () => {
  alertBox.classList.add('hidden');
};

// Sakura Petals
const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;
let petals = [];
for (let i = 0; i < 40; i++) {
  petals.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 5 + 2,
    speed: Math.random() * 1 + 0.5
  });
}
function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach(p => {
    ctx.beginPath();
    ctx.fillStyle = "rgba(255,182,193,0.7)";
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    p.y += p.speed;
    p.x += Math.sin(p.y * 0.02);
    if (p.y > canvas.height) p.y = -10;
  });
  requestAnimationFrame(animatePetals);
}
animatePetals();
