document.addEventListener('DOMContentLoaded', () => {
    iniciarBrilhosCanvas();
    configurarAberturaEnvelope();
    iniciarEfeito3D();
    iniciarContagemRegressiva();
    configurarFormularioRSVP();
});

function iniciarBrilhosCanvas() {
    const canvas = document.getElementById('sparklesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    });

    const cores = ['#FFD000', '#F5B800', '#FFE066', '#FFF3BF', '#FCC419'];
    const brilhos = Array.from({ length: 95 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 3.2 + 1.2,
        vy: Math.random() * 1.3 + 0.4,
        vx: (Math.random() - 0.5) * 0.6,
        alpha: Math.random(),
        vAlpha: (Math.random() * 0.03 + 0.01) * (Math.random() < 0.5 ? 1 : -1),
        cor: cores[Math.floor(Math.random() * cores.length)]
    }));

    function desenhar() {
        ctx.clearRect(0, 0, w, h);
        brilhos.forEach((b) => {
            b.y += b.vy;
            b.x += b.vx;
            b.alpha += b.vAlpha;

            if (b.alpha >= 1 || b.alpha <= 0.15) b.vAlpha *= -1;
            if (b.y > h + 10) {
                b.y = -10;
                b.x = Math.random() * w;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0.1, Math.min(1, b.alpha));
            ctx.fillStyle = b.cor;
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#FFD000';

            ctx.beginPath();
            ctx.moveTo(b.x, b.y - b.r * 1.8);
            ctx.lineTo(b.x + b.r * 0.5, b.y - b.r * 0.5);
            ctx.lineTo(b.x + b.r * 1.8, b.y);
            ctx.lineTo(b.x + b.r * 0.5, b.y + b.r * 0.5);
            ctx.lineTo(b.x, b.y + b.r * 1.8);
            ctx.lineTo(b.x - b.r * 0.5, b.y + b.r * 0.5);
            ctx.lineTo(b.x - b.r * 1.8, b.y);
            ctx.lineTo(b.x - b.r * 0.5, b.y - b.r * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        });
        requestAnimationFrame(desenhar);
    }

    desenhar();
}

function configurarAberturaEnvelope() {
    const openingScreen = document.getElementById('openingScreen');
    const envelope = document.getElementById('envelope3d');
    const openBtn = document.getElementById('openInvitation');
    const openHint = document.getElementById('openHint');

    if (!openBtn || !envelope || !openingScreen) return;

    openBtn.addEventListener('click', () => {
        envelope.classList.add('open');
        if (openHint) openHint.textContent = 'Bem-vindos ao nosso sonho!';

        setTimeout(() => {
            openingScreen.classList.add('opened-hide');
        }, 2100);
    });
}

function iniciarEfeito3D() {
    const elementos = document.querySelectorAll('.tilt-3d');

    elementos.forEach((el) => {
        const maxTilt = parseFloat(el.dataset.tiltMax) || 6;

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const rotX = (-y * maxTilt * 2).toFixed(2);
            const rotY = (x * maxTilt * 2).toFixed(2);

            el.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015, 1.015, 1.015)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

function iniciarContagemRegressiva() {
    const dataCasamento = new Date('2027-02-27T16:00:00').getTime();

    const atualizar = () => {
        const agora = Date.now();
        const diff = Math.max(0, dataCasamento - agora);

        const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diff / 1000 / 60) % 60);
        const segundos = Math.floor((diff / 1000) % 60);

        const elD = document.getElementById('days');
        const elH = document.getElementById('hours');
        const elM = document.getElementById('minutes');
        const elS = document.getElementById('seconds');

        if (elD) elD.textContent = String(dias).padStart(2, '0');
        if (elH) elH.textContent = String(horas).padStart(2, '0');
        if (elM) elM.textContent = String(minutos).padStart(2, '0');
        if (elS) elS.textContent = String(segundos).padStart(2, '0');
    };

    atualizar();
    setInterval(atualizar, 1000);
}

function configurarFormularioRSVP() {
    const form = document.getElementById('rsvpForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('guestName').value.trim();
        const presenca = document.getElementById('guestAttendance').value;
        const msg = document.getElementById('guestMessage').value.trim();

        const texto = `Olá! Confirmação de presença para o casamento de Maria Eduarda & Luiz:\n*Nome:* ${nome}\n*Presença:* ${presenca}${msg ? `\n*Mensagem:* ${msg}` : ''}`;
        alert('Obrigada! Sua confirmação foi registrada com carinho:\n\n' + texto);
        form.reset();
    });
}