/**
 * Portfolio — Raj Kumar D
 * Futuristic 3D Interactive Portfolio Script
 */

// ============================================
// CURSOR GLOW
// ============================================
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ============================================
// THREE.JS PARTICLE BACKGROUND
// ============================================
(function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 80;

    // --- Primary cyan particles ---
    const count = window.innerWidth < 768 ? 800 : 1800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 300;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 300;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 300;

        // Alternate primary and secondary theme colors
        const isPrimary = Math.random() > 0.3;
        colors[i * 3]     = 1.0;
        colors[i * 3 + 1] = isPrimary ? 0.2 : 0.6;
        colors[i * 3 + 2] = isPrimary ? 0.4 : 0.2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
        size: 0.6,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
    });

    const mesh = new THREE.Points(geo, mat);
    scene.add(mesh);

    // --- Grid lines (subtle depth grid) ---
    const gridHelper = new THREE.GridHelper(400, 30, 0x003333, 0x001111);
    gridHelper.position.y = -60;
    gridHelper.material.opacity = 0.15;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Mouse influence
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.3;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    });

    let clock = 0;
    function animate() {
        requestAnimationFrame(animate);
        clock += 0.0005;

        mesh.rotation.y += 0.0006 + mouseX * 0.002;
        mesh.rotation.x += 0.0003 + mouseY * 0.001;

        gridHelper.rotation.y = clock * 0.2;

        camera.position.x += (mouseX * 5 - camera.position.x) * 0.03;
        camera.position.y += (-mouseY * 5 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
})();

// ============================================
// VANILLA TILT
// ============================================
window.addEventListener('load', () => {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
            max: 8,
            speed: 400,
            glare: true,
            'max-glare': 0.15,
            scale: 1.02,
            perspective: 1000
        });
    }
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    updateActiveNav();
});

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.clientHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            navLinks.forEach(l => l.classList.remove('active'));
            const active = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}

// ============================================
// MOBILE MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('open');
    }
});

// ============================================
// TYPED TEXT EFFECT
// ============================================
const roles = [
    'ECE Engineer',
    'Embedded Systems Dev',
    'AI / ML Builder',
    'IoT Innovator',
    'VLSI Designer',
    'DRDO Intern',
];

let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');

function typeRole() {
    if (!typedEl) return;
    const current = roles[roleIdx];

    if (deleting) {
        typedEl.textContent = current.slice(0, charIdx--);
        if (charIdx < 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(typeRole, 400);
            return;
        }
        setTimeout(typeRole, 40);
    } else {
        typedEl.textContent = current.slice(0, charIdx++);
        if (charIdx > current.length) {
            deleting = true;
            setTimeout(typeRole, 2000);
            return;
        }
        setTimeout(typeRole, 70);
    }
}

setTimeout(typeRole, 800);

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 75, behavior: 'smooth' });
        }
    });
});

// ============================================
// INTERSECTION OBSERVER — FADE + SKILL/STAT BARS
// ============================================
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

// Skill bars
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-prog').forEach(bar => {
                bar.classList.add('animate');
            });
            entry.target.querySelectorAll('.stat-fill').forEach(fill => {
                fill.classList.add('animate');
            });
        } else {
            entry.target.querySelectorAll('.skill-prog').forEach(bar => {
                bar.classList.remove('animate');
            });
            entry.target.querySelectorAll('.stat-fill').forEach(fill => {
                fill.classList.remove('animate');
            });
        }
    });
}, { threshold: 0.2 });

// Stat number counter
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const el = entry.target;
        if (entry.isIntersecting) {
            // Only start if not already animating
            if (el.dataset.animating === 'true') return;
            el.dataset.animating = 'true';
            
            const target = parseFloat(el.dataset.target);
            const suffix = el.dataset.suffix || '';
            const isFloat = target % 1 !== 0;
            let start = 0;
            const duration = 1500;
            const step = 16;
            const increment = target / (duration / step);

            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    el.textContent = isFloat ? target.toFixed(2) : Math.floor(target);
                    if (suffix) el.textContent += suffix;
                    clearInterval(timer);
                } else {
                    el.textContent = isFloat ? start.toFixed(2) : Math.floor(start);
                    if (suffix) el.textContent += suffix;
                }
            }, step);
            
            // Store timer info to clear it later if needed
            el.dataset.timerId = timer;
        } else {
            // Reset when out of view
            el.dataset.animating = 'false';
            if (el.dataset.timerId) {
                clearInterval(parseInt(el.dataset.timerId));
            }
            el.textContent = '0' + (el.dataset.suffix || '');
        }
    });
}, { threshold: 0.5 });

// Observe everything
document.querySelectorAll('.glass-card, .timeline-card, .section-header').forEach(el => {
    el.classList.add('fade-up');
    fadeObserver.observe(el);
});

document.querySelectorAll('.skill-group, .about-stats-col').forEach(el => {
    skillObserver.observe(el);
});

document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    statObserver.observe(el);
});

// ============================================
// CONTACT FORM
// ============================================
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;

    setTimeout(() => {
        const to = 'rajkumardofficial@gmail.com';
        const name = document.getElementById('name')?.value || '';
        const subject = document.getElementById('subject')?.value || 'Portfolio Inquiry';
        const body = document.getElementById('message')?.value || '';

        window.open(`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Raj,\n\n${body}\n\n— ${name}`)}`);

        btn.innerHTML = '<span>Message Sent! ✓</span>';
        btn.style.background = 'linear-gradient(135deg, #00cc64, #00aa44)';
        e.target.reset();

        setTimeout(() => {
            btn.innerHTML = original;
            btn.disabled = false;
            btn.style.background = '';
        }, 4000);
    }, 800);
}

// ============================================
// AUDIO SYSTEM (Web Audio API)
// ============================================
const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = AudioContext ? new AudioContext() : null;

function playTone(freq, type, duration, vol) {
    if (!audioCtx || audioCtx.state === 'suspended') return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

const sfx = {
    hover: () => playTone(800, 'sine', 0.05, 0.01),
    click: () => {
        if (!audioCtx || audioCtx.state === 'suspended') return;
        playTone(1200, 'square', 0.08, 0.03);
        playTone(1600, 'sine', 0.1, 0.02);
    },
    open: () => {
        if (!audioCtx || audioCtx.state === 'suspended') return;
        
        // F# Major chord frequencies (classic Mac startup chime approximation)
        const freqs = [369.99, 466.16, 554.37, 739.99, 932.33, 1108.73];
        const duration = 3.5; // Long, resonant tail
        
        const mainGain = audioCtx.createGain();
        mainGain.connect(audioCtx.destination);
        
        // Attack and long decay for the whole chord
        mainGain.gain.setValueAtTime(0, audioCtx.currentTime);
        mainGain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.1);
        mainGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        
        // Create an oscillator for each note in the chord
        freqs.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const oscGain = audioCtx.createGain();
            
            // Mix of sine (fundamental) and triangle (harmonics)
            osc.type = idx < 2 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            // Slightly detune to make it sound chorus-y and rich
            osc.detune.setValueAtTime(Math.random() * 10 - 5, audioCtx.currentTime);
            
            // Balance volumes - lower notes louder, high notes quieter
            const vol = 1 - (idx * 0.15);
            oscGain.gain.setValueAtTime(vol, audioCtx.currentTime);
            
            osc.connect(oscGain);
            oscGain.connect(mainGain);
            
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + duration);
        });
    }
};

// Bind sounds to interactive elements
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a, button, .social-pill, .nav-link, .proj-link').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (audioCtx && audioCtx.state === 'running') sfx.hover();
        });
        el.addEventListener('click', () => {
            if (audioCtx && audioCtx.state === 'running') sfx.click();
        });
    });
});

// ============================================
// SPLASH SCREEN DISMISS & AUDIO INIT
// ============================================
(function () {
    const splash = document.getElementById('splash-screen');
    const statusEl = splash?.querySelector('.splash-status');
    const enterBtn = document.getElementById('splash-enter');
    const splashBar = splash?.querySelector('.splash-bar');
    
    const messages = [
        'Initializing portfolio...', 
        'Loading components...', 
        'Calibrating UI...', 
        'System Ready.'
    ];
    let idx = 0;
    const msgInterval = setInterval(() => {
        if (statusEl && idx < messages.length) {
            statusEl.textContent = messages[idx++];
        }
    }, 800);

    // After ~3.2s, wait for user interaction to enter
    setTimeout(() => {
        clearInterval(msgInterval);
        if (enterBtn) {
            if (splashBar) splashBar.style.display = 'none'; // hide progress bar
            enterBtn.style.opacity = '1';
            enterBtn.style.pointerEvents = 'auto';
            
            enterBtn.addEventListener('click', () => {
                // Initialize audio context on first user interaction
                if (audioCtx) {
                    if (audioCtx.state === 'suspended') {
                        audioCtx.resume().then(() => sfx.open());
                    } else {
                        sfx.open();
                    }
                }
                
                if (splash) {
                    splash.classList.add('hidden');
                    // Remove from DOM after fade completes
                    setTimeout(() => splash.remove(), 900);
                }
            });
        }
    }, 3200);
})();

// ============================================
// CONSOLE EASTER EGG
// ============================================
console.log(
    '%c⚡ Raj Kumar D — Portfolio v2.0',
    'font-size:18px; color:#ff3366; font-family:monospace; font-weight:bold;'
);
console.log(
    '%cECE Engineer | DRDO Intern | AI & Embedded Systems',
    'font-size:13px; color:#ff9933; font-family:monospace;'
);
