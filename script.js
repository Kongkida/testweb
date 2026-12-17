// PiPanel: JavaScript สำหรับทดลองการโต้ตอบบนหน้าเว็บ
const $ = (selector) => document.querySelector(selector);

// นาฬิกาและวันที่
function updateClock() {
  const now = new Date();
  $('#clock').textContent = now.toLocaleTimeString('th-TH');
  $('#timeValue').textContent = now.toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit'
  });
  $('#dateValue').textContent = now.toLocaleDateString('th-TH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}
updateClock();
setInterval(updateClock, 1000);

// ตัวนับจำนวนครั้งที่เปิดหน้าเว็บใน session ปัจจุบัน
const visitKey = 'pipanel-visits';
const visits = Number(sessionStorage.getItem(visitKey) || 0) + 1;
sessionStorage.setItem(visitKey, visits);
$('#visitCount').textContent = visits;

// ปุ่มเพิ่มค่าและรีเซ็ต
let count = 0;
$('#addBtn').addEventListener('click', () => {
  count += 1;
  $('#counter').textContent = count;
});
$('#resetBtn').addEventListener('click', () => {
  count = 0;
  $('#counter').textContent = count;
});

// รับข้อความจากช่องกรอก
function showMessage() {
  const value = $('#messageInput').value.trim();
  $('#messageOutput').textContent = value
    ? `คุณพิมพ์ว่า: ${value}`
    : 'กรุณาพิมพ์ข้อความก่อนกดส่ง';
}
$('#sendBtn').addEventListener('click', showMessage);
$('#messageInput').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') showMessage();
});

// แสดงข้อมูลจากเบราว์เซอร์
$('#browserLang').textContent = navigator.language || 'ไม่ทราบ';
$('#screenSize').textContent = `${window.screen.width} × ${window.screen.height}`;
$('#platform').textContent = navigator.platform || 'ไม่ทราบ';

// สลับธีม และจำค่าภายในแท็บ
const savedTheme = sessionStorage.getItem('pipanel-theme');
if (savedTheme === 'light') document.body.classList.add('light');
$('#themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light');
  sessionStorage.setItem('pipanel-theme', document.body.classList.contains('light') ? 'light' : 'dark');
});
