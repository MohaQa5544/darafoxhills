/* تشغيل البرنامج بعد تحميل الصفحة */
function siStart() {
  window.SI.boot().catch(function (e) {
    console.error(e);
    var box = document.createElement('div'); box.className = 'setup';
    box.innerHTML = '<div class="setup-card"><h1>تعذر تشغيل البرنامج</h1><p></p><button class="btn" onclick="location.reload()">إعادة المحاولة</button></div>';
    box.querySelector('p').textContent = (e && e.message) || String(e);
    var app = document.getElementById('app'); app.innerHTML = ''; app.appendChild(box);
  });
}
if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', siStart); else siStart();
