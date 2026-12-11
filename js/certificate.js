// AI Academy — Rasmiy Raqamli Sertifikat Renderi va Yuqori Sifatli PNG Eksporti

window.AICertificate = (function () {
  function renderCertificateMarkup(cert, { interactiveTilt = true, id = 'certificatePrintArea' } = {}) {
    const tiltClass = interactiveTilt ? 'tilt-card' : '';
    return `
      <div class="tilt-wrapper">
        <div id="${id}" class="${tiltClass} certificate-frame rounded-2xl p-6 sm:p-10 relative overflow-hidden text-left" data-tilt-max="7" data-tilt-scale="1.01">
          <!-- Dekorativ fon nurlari -->
          <div class="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-purple-600/20 blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-blue-600/20 blur-3xl pointer-events-none"></div>

          <div class="relative z-10 flex flex-col gap-6">
            <!-- Yuqori sarlavha -->
            <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 border border-white/20">
                  <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 18l1.2 2.2L8.5 21l-2.3.8L5 24l-1.2-2.2L1.5 21l2.3-.8L5 18z" />
                  </svg>
                </div>
                <div>
                  <div class="text-base font-bold tracking-wide text-white font-display">AI ACADEMY</div>
                  <div class="text-[11px] uppercase tracking-[0.2em] text-cyan-300">Sun'iy Intellekt Ta'lim Platformasi</div>
                </div>
              </div>
              <div class="px-3.5 py-1.5 rounded-full text-xs font-medium border border-violet-400/40 bg-violet-500/15 text-violet-200 font-mono-code">
                ID: ${escapeHtml(cert.id)}
              </div>
            </div>

            <!-- Markaziy matn -->
            <div class="space-y-3 py-2">
              <p class="text-xs uppercase tracking-[0.24em] text-blue-300 font-semibold">Muvaffaqiyatli Yakunlash Sertifikati</p>
              <p class="text-sm text-slate-300">Ushbu rasmiy hujjat quyidagi bitiruvchi</p>
              <h3 class="text-2xl sm:text-4xl font-extrabold text-gradient font-display tracking-tight">
                ${escapeHtml(cert.studentName)}
              </h3>
              <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                tomonidan <span class="text-white font-semibold">«${escapeHtml(cert.courseTitle)}»</span>
                (${escapeHtml(cert.level)} daraja) o'quv dasturining barcha nazariy darslari, testlari va amaliy topshiriqlari
                <span class="text-cyan-300 font-semibold">${escapeHtml(cert.score || '100%')}</span> natija bilan muvaffaqiyatli yakunlanganini tasdiqlaydi.
              </p>
            </div>

            <!-- Pastki imzo va muhr -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-white/10 items-end">
              <div>
                <div class="text-[11px] uppercase tracking-wider text-slate-400">Berilgan sana</div>
                <div class="text-sm font-semibold text-white mt-0.5">${escapeHtml(cert.issuedAt)}</div>
              </div>
              <div class="sm:text-center">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Tasdiqlangan Raqamli Hujjat
                </div>
              </div>
              <div class="sm:text-right">
                <div class="font-display italic text-lg text-violet-200 leading-none">AI Academy Kengashi</div>
                <div class="text-[11px] text-slate-400 mt-1">Akademik Direktor va Mentorlar</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function downloadCertificatePNG(cert) {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 1600, 1040);
    bg.addColorStop(0, '#040816');
    bg.addColorStop(0.5, '#0b1433');
    bg.addColorStop(1, '#050918');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1600, 1040);

    // Glows
    const purpleGlow = ctx.createRadialGradient(220, 180, 10, 220, 180, 520);
    purpleGlow.addColorStop(0, 'rgba(139, 92, 246, 0.35)');
    purpleGlow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = purpleGlow;
    ctx.fillRect(0, 0, 1600, 1040);

    const blueGlow = ctx.createRadialGradient(1380, 860, 10, 1380, 860, 520);
    blueGlow.addColorStop(0, 'rgba(37, 99, 235, 0.35)');
    blueGlow.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = blueGlow;
    ctx.fillRect(0, 0, 1600, 1040);

    // Outer frame
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.65)';
    ctx.lineWidth = 4;
    roundRect(ctx, 48, 48, 1504, 944, 28);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, 68, 68, 1464, 904, 20);
    ctx.stroke();

    // Header
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px Inter, Segoe UI, sans-serif';
    ctx.fillText('AI ACADEMY', 120, 155);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 18px Inter, Segoe UI, sans-serif';
    ctx.fillText("SUN'IY INTELLEKT TA'LIM PLATFORMASI", 120, 188);

    // ID Pill
    ctx.fillStyle = 'rgba(139, 92, 246, 0.22)';
    roundRect(ctx, 1180, 118, 300, 52, 26);
    ctx.fill();
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.55)';
    ctx.stroke();
    ctx.fillStyle = '#ddd6fe';
    ctx.font = '600 20px monospace';
    ctx.fillText(`ID: ${cert.id}`, 1215, 151);

    // Divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(120, 235);
    ctx.lineTo(1480, 235);
    ctx.stroke();

    // Subtitle
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 22px Inter, Segoe UI, sans-serif';
    ctx.fillText('MUVAFFAQIYATLI YAKUNLASH SERTIFIKATI', 120, 320);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '26px Inter, Segoe UI, sans-serif';
    ctx.fillText('Ushbu rasmiy sertifikat quyidagi bitiruvchi', 120, 385);

    // Student Name
    const nameGrad = ctx.createLinearGradient(120, 420, 920, 500);
    nameGrad.addColorStop(0, '#ffffff');
    nameGrad.addColorStop(0.55, '#c4b5fd');
    nameGrad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = nameGrad;
    ctx.font = 'bold 68px Inter, Segoe UI, sans-serif';
    ctx.fillText(cert.studentName, 120, 485);

    // Course text
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '28px Inter, Segoe UI, sans-serif';
    const bodyText = `tomonidan «${cert.courseTitle}» (${cert.level} daraja) o'quv dasturi barcha nazariy va amaliy bosqichlari bilan ${cert.score || '100%'} natijada muvaffaqiyatli yakunlanganini tasdiqlaydi.`;
    wrapText(ctx, bodyText, 120, 565, 1340, 44);

    // Bottom Divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.moveTo(120, 790);
    ctx.lineTo(1480, 790);
    ctx.stroke();

    // Footer Metadata
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px Inter, Segoe UI, sans-serif';
    ctx.fillText('BERILGAN SANA', 120, 845);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px Inter, Segoe UI, sans-serif';
    ctx.fillText(cert.issuedAt, 120, 885);

    // Verified badge
    ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
    roundRect(ctx, 590, 835, 380, 56, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
    ctx.stroke();
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '600 22px Inter, Segoe UI, sans-serif';
    ctx.fillText('✓ Tasdiqlangan Raqamli Hujjat', 622, 871);

    // Signature
    ctx.fillStyle = '#ddd6fe';
    ctx.font = 'italic bold 32px Georgia, serif';
    ctx.fillText('AI Academy Kengashi', 1140, 860);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px Inter, Segoe UI, sans-serif';
    ctx.fillText('Akademik Direktor va Mentorlar', 1140, 895);

    const link = document.createElement('a');
    link.download = `AI-Academy-Sertifikat-${cert.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[n] + ' ';
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, curY);
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  return {
    renderCertificateMarkup,
    downloadCertificatePNG
  };
})();
