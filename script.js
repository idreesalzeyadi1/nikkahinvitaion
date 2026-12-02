document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const stageCurtain = document.getElementById('stage-curtain');
  const openSealBtn = document.getElementById('open-seal-btn');
  const stageIntro = document.getElementById('stage-intro');
  const skipIntroBtn = document.getElementById('skip-intro-btn');
  const stageMain = document.getElementById('stage-main');
  const musicToggle = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');

  const introSteps = [
    document.getElementById('intro-step-1'),
    document.getElementById('intro-step-2'),
    document.getElementById('intro-step-3')
  ];

  // =========================================================
  // 1. AMBIENT SPIRITUAL MELODY SYNTHESIZER (WEB AUDIO API)
  // =========================================================
  let audioCtx = null;
  let isPlaying = false;
  let melodyTimer = null;

  function startSpiritualMelody() {
    if (isPlaying) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!audioCtx) {
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isPlaying = true;
    musicToggle.classList.remove('hidden', 'paused');
    musicLabel.textContent = 'Melody On';

    // Hijaz / Eastern Spiritual Scale Frequencies (D4, Eb4, F#4, G4, A4, Bb4, C5, D5)
    const scale = [293.66, 311.13, 369.99, 392.00, 440.00, 466.16, 523.25, 587.33];
    const pattern = [0, 2, 3, 4, 3, 2, 1, 0, 4, 5, 4, 3, 2, 3, 1, 0];
    let step = 0;

    function playNote() {
      if (!isPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const freq = scale[pattern[step % pattern.length]];

      const osc = audioCtx.createOscillator();
      const padOsc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      padOsc.type = 'triangle';
      padOsc.frequency.setValueAtTime(freq * 0.5, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);

      osc.connect(gain);
      padOsc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      padOsc.start(now);
      osc.stop(now + 2.4);
      padOsc.stop(now + 2.4);

      step++;
      melodyTimer = setTimeout(playNote, 1550);
    }

    playNote();
  }

  function toggleMelody() {
    if (!audioCtx) {
      startSpiritualMelody();
      return;
    }
    if (isPlaying) {
      isPlaying = false;
      clearTimeout(melodyTimer);
      musicToggle.classList.add('paused');
      musicLabel.textContent = 'Melody Off';
    } else {
      startSpiritualMelody();
    }
  }

  musicToggle.addEventListener('click', toggleMelody);

  // =========================================================
  // 2. STAGE TRANSITIONS (CURTAIN -> SHIA INTRO -> MAIN CARD)
  // =========================================================
  let introTimers = [];
  let mainRevealed = false;

  function enterMainInvitation() {
    if (mainRevealed) return;
    mainRevealed = true;
    introTimers.forEach(t => clearTimeout(t));

    stageIntro.classList.add('fade-out');
    setTimeout(() => {
      stageIntro.classList.add('hidden');
      stageMain.classList.remove('hidden');
      triggerScrollReveal();
    }, 850);
  }

  function runCinematicIntro() {
    stageIntro.classList.remove('hidden');

    // Step 1: Bismillah
    introTimers.push(setTimeout(() => {
      introSteps[0].classList.add('active');
    }, 200));

    // Step 2: Maula Ali (A.S.) & Bibi Fatema (S.A.)
    introTimers.push(setTimeout(() => {
      introSteps[0].classList.remove('active');
      introSteps[1].classList.add('active');
    }, 3200));

    // Step 3: Urdu Couplet
    introTimers.push(setTimeout(() => {
      introSteps[1].classList.remove('active');
      introSteps[2].classList.add('active');
    }, 6800));

    // Auto transition to Main Invitation
    introTimers.push(setTimeout(() => {
      enterMainInvitation();
    }, 10500));
  }

  openSealBtn.addEventListener('click', () => {
    startSpiritualMelody();
    stageCurtain.classList.add('open');

    setTimeout(() => {
      stageCurtain.classList.add('hidden');
      runCinematicIntro();
    }, 1350);
  });

  skipIntroBtn.addEventListener('click', enterMainInvitation);

  // =========================================================
  // 3. LIVE COUNTDOWN TO 19 JANUARY 2027, 7:00 PM IST
  // =========================================================
  const targetDate = new Date('2027-01-19T19:00:00+05:30').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMinutes = document.getElementById('cd-minutes');
  const elSeconds = document.getElementById('cd-seconds');
  const elStatus = document.getElementById('countdown-status');

  function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      elDays.textContent = '000';
      elHours.textContent = '00';
      elMinutes.textContent = '00';
      elSeconds.textContent = '00';
      elStatus.textContent = 'Mubarak! The Blessed Ceremony Has Begun';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    elDays.textContent = String(days).padStart(3, '0');
    elHours.textContent = String(hours).padStart(2, '0');
    elMinutes.textContent = String(minutes).padStart(2, '0');
    elSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================
  // 4. INTERACTIVE SALAWAT COUNTER (STARTS AT 110)
  // =========================================================
  let salawatCount = 110;
  const salawatBtn = document.getElementById('salawat-btn');
  const salawatBadge = document.getElementById('salawat-count');
  const salawatFeedback = document.getElementById('salawat-feedback');

  salawatBtn.addEventListener('click', () => {
    salawatCount++;
    salawatBadge.textContent = salawatCount;
    salawatFeedback.textContent = `JazakAllah! ${salawatCount} Salawat offered for Sayyed Mohammad Naqi & Sayyeda Tafsir Fatema`;
  });

  // =========================================================
  // 5. SAVE TO CALENDAR (.ICS DOWNLOAD)
  // =========================================================
  const saveCalBtn = document.getElementById('save-calendar-btn');
  saveCalBtn.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Royal Nikaah Invitation//EN',
      'BEGIN:VEVENT',
      'DTSTART:20270119T133000Z',
      'DTEND:20270119T173000Z',
      'SUMMARY:Nikaah & Reception - Sayyed Mohammad Naqi & Sayyeda Tafsir Fatema',
      'DESCRIPTION:Nikaah at 7:00 PM followed by Reception at 9:00 PM. With the blessings of Maula Ali (A.S.) & Bibi Fatematuz Zahra (S.A.).',
      'LOCATION:Hussainy Hall, Bukhari Mohalla, Kodinar - Gujarat',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Nikaah_Sayyed_Mohammad_Naqi.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });

  // =========================================================
  // 6. SCROLL REVEAL OBSERVER
  // =========================================================
  function triggerScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
  }

  // =========================================================
  // 7. FLOATING GOLD PARTICLES CANVAS
  // =========================================================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  for (let i = 0; i < 48; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -Math.random() * 0.55 - 0.15,
      alpha: Math.random() * 0.65 + 0.2
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 215, 110, ${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
});
