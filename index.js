// auto-space.js
// Node.js script untuk "auto-space" di Windows dengan memanggil PowerShell SendKeys.
// Cara pakai: node auto-space.js
// Tekan Ctrl+C untuk berhenti.

const { spawn } = require('child_process');

const INTERVAL_MS = 40 * 1000; // ganti sesuai kebutuhan (contoh: 60.000 ms = 1 menit)

// Konstruksi perintah PowerShell yang singkat:
// - Add-Type System.Windows.Forms
// - [System.Windows.Forms.SendKeys]::SendWait(" ")
const psCommand = Add-Type -AssemblyName System.Windows.Forms;[System.Windows.Forms.SendKeys]::SendWait(" ");

// Fungsi yang memanggil PowerShell untuk mengirim spasi
function sendSpaceOnce() {
  // -WindowStyle Hidden supaya tidak muncul jendela Powershell
  const ps = spawn('powershell.exe', ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', psCommand], {
    windowsHide: true
  });

  ps.on('error', (err) => {
    console.error('Gagal menjalankan PowerShell:', err.message);
  });

  // debug (opsional): uncomment jika mau log setiap kali dikirim
  // ps.stdout.on('data', d => console.log('ps stdout:', d.toString()));
  // ps.stderr.on('data', d => console.error('ps stderr:', d.toString()));
}

console.log(Auto-space aktif. Mengirim satu spasi setiap ${INTERVAL_MS} ms. Tekan Ctrl+C untuk berhenti.);

// Kirim spasi pertama segera, lalu interval
sendSpaceOnce();
const interval = setInterval(sendSpaceOnce, INTERVAL_MS);

// Menangani exit dengan rapi
process.on('SIGINT', () => {
  console.log('\nBerhenti. Terima kasih.');
  clearInterval(interval);
  process.exit(0);
});