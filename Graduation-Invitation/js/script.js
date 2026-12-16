
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openInvitation");
const waxSeal = document.querySelector(".wax-seal");

const envelopeScreen = document.getElementById("envelopeScreen");
const invitationPage = document.getElementById("invitationPage");

const contactToggle = document.getElementById("contactToggle");
const contactPanel = document.getElementById("contactPanel");
const copyPhone = document.getElementById("copyPhone");
const copyFeedback = document.getElementById("copyFeedback");

// Music elements
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

let isMusicPlaying = false;
let isOpening = false;


// =====================================
// 2. BACKGROUND MUSIC
// =====================================

// Cập nhật giao diện nút nhạc
function updateMusicButton(playing) {

    isMusicPlaying = playing;

    if (musicToggle) {
        musicToggle.classList.add("visible");
        musicToggle.classList.toggle("playing", playing);
    }

    if (musicIcon) {
        musicIcon.textContent = playing ? "♫" : "♪";
    }

}


// Phát nhạc nền
async function playBackgroundMusic() {

    if (!backgroundMusic) {
        console.error("Không tìm thấy phần tử audio!");
        return;
    }

    try {

        backgroundMusic.volume = 0.5;

        await backgroundMusic.play();

        updateMusicButton(true);

    } catch (error) {

        console.error("Không thể phát nhạc:", error);

        updateMusicButton(false);

    }

}


// Bật / tắt nhạc
if (musicToggle && backgroundMusic) {

    musicToggle.addEventListener("click", async () => {

        if (isMusicPlaying) {

            backgroundMusic.pause();

            updateMusicButton(false);

        } else {

            await playBackgroundMusic();

        }

    });

}


// Đồng bộ trạng thái nếu nhạc tự kết thúc hoặc bị tạm dừng
if (backgroundMusic) {

    backgroundMusic.addEventListener("play", () => {
        updateMusicButton(true);
    });

    backgroundMusic.addEventListener("pause", () => {
        updateMusicButton(false);
    });

    backgroundMusic.addEventListener("ended", () => {
        updateMusicButton(false);
    });

}


// =====================================
// 3. EXTRA EFFECTS - GOLD DUST
// =====================================

const calm = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createGoldBurst() {

    if (calm || !envelope || !window.goldDustSpecks) {
        return;
    }

    const box = envelope.getBoundingClientRect();

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const colors = [
        "#F0DDB4",
        "#C7A66A",
        "#E9D7AF"
    ];

    for (let i = 0; i < 150; i++) {

        const angle = random(
            Math.PI * 1.1,
            Math.PI * 1.9
        );

        const power = random(120, 620);

        window.goldDustSpecks.push({

            x: box.left + box.width / 2,
            y: box.top + box.height * 0.3,

            vx: Math.cos(angle) * power,
            vy: Math.sin(angle) * power,

            size: random(1, 3.2),
            color: colors[i % 3],
            phase: random(0, 6),
            life: random(2, 4.5)

        });

    }

}


// =====================================
// 4. OPEN ENVELOPE FUNCTION
// =====================================

function openEnvelope() {

    // Chỉ mở thiệp một lần
    if (isOpening) return;

    isOpening = true;

    // Phát nhạc nền
    playBackgroundMusic();

    // Khóa nút mở thiệp
    if (openButton) {

        openButton.disabled = true;

        openButton.innerHTML = `
            <span>OPENING YOUR INVITATION...</span>
            <span class="button-arrow">✦</span>
        `;

    }

    // Hiệu ứng bụi vàng
    createGoldBurst();

    // Mở phong bì
    if (envelope) {
        envelope.classList.add("is-open");
    }

    // Làm mờ màn hình phong bì
    setTimeout(() => {

        if (envelopeScreen) {
            envelopeScreen.classList.add("is-leaving");
        }

    }, 2200);

    // Hiển thị thiệp chính
    setTimeout(() => {

        if (envelopeScreen) {
            envelopeScreen.style.display = "none";
        }

        if (invitationPage) {
            invitationPage.classList.add("is-visible");
        }

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 3000);

}


// =====================================
// 5. BUTTON + WAX SEAL CLICK EVENT
// =====================================

// Click nút mở thiệp
if (openButton) {

    openButton.addEventListener("click", openEnvelope);

}


// Click trực tiếp vào con dấu sáp
if (waxSeal) {

    waxSeal.addEventListener("click", (event) => {

        event.preventDefault();
        event.stopPropagation();

        openEnvelope();

    });

}


// =====================================
// 6. CONTACT BUTTON
// =====================================

if (contactToggle && contactPanel) {

    contactToggle.addEventListener("click", () => {

        const isHidden = contactPanel.hidden;

        contactPanel.hidden = !isHidden;

        contactToggle.setAttribute(
            "aria-expanded",
            String(isHidden)
        );

        contactToggle.innerHTML = isHidden
            ? 'ĐÓNG THÔNG TIN <span>✦</span>'
            : 'LIÊN HỆ KIM YẾN <span>✦</span>';

    });

}


// =====================================
// 7. COPY PHONE NUMBER
// =====================================

if (copyPhone) {

    copyPhone.addEventListener("click", async () => {

        const phoneNumber = "0902355169";

        try {

            await navigator.clipboard.writeText(phoneNumber);

            if (copyFeedback) {
                copyFeedback.textContent =
                    "Đã sao chép số điện thoại!";
            }

        } catch (error) {

            if (copyFeedback) {
                copyFeedback.textContent =
                    "Không thể tự sao chép. Bạn hãy chọn số điện thoại phía trên.";
            }

        }

    });

}


// =====================================
// 8. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".hero-section, .about-section, .event-section, .location-section, .contact-section"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("is-revealed");
    });

}


// =====================================
// 9. GOLD DUST BACKGROUND
// =====================================

if (!calm) {

    const canvas = document.createElement("canvas");

    canvas.className = "gold-dust";
    canvas.setAttribute("aria-hidden", "true");

    document.body.append(canvas);

    const ctx = canvas.getContext("2d");

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const colors = [
        "#F0DDB4",
        "#C7A66A",
        "#E9D7AF"
    ];

    const resize = () => {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

    };

    resize();

    window.addEventListener("resize", resize);

    let specks = Array.from({ length: 45 }, () => ({

        x: random(0, window.innerWidth),
        y: random(0, window.innerHeight),

        vx: random(-6, 6),
        vy: random(8, 26),

        size: random(0.7, 2),

        color: colors[Math.floor(random(0, 3))],

        phase: random(0, 6)

    }));

    window.goldDustSpecks = specks;

    let last = performance.now();

    const draw = now => {

        const dt = Math.min(
            (now - last) / 1000,
            0.05
        );

        last = now;

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        specks = specks.filter(
            s => s.life === undefined || s.life > 0
        );

        window.goldDustSpecks = specks;

        for (const s of specks) {

            if (s.life === undefined) {

                if (s.y > canvas.height + 5) {

                    s.y = -5;
                    s.x = random(0, canvas.width);

                }

            } else {

                s.life -= dt;

                s.vx *= 1 - 1.6 * dt;

                s.vy += (45 - s.vy) * 1.6 * dt;

            }

            s.x += s.vx * dt;
            s.y += s.vy * dt;

            ctx.globalAlpha =
                (0.55 + 0.4 * Math.sin(now / 500 + s.phase))
                * Math.min(1, s.life ?? 1);

            ctx.fillStyle = s.color;

            ctx.beginPath();

            ctx.arc(
                s.x,
                s.y,
                s.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }

        requestAnimationFrame(draw);

    };

    requestAnimationFrame(draw);

}


// =====================================
// 10. REVEAL ELEMENTS ON SCROLL
// =====================================

if (!calm && "IntersectionObserver" in window) {

    const items = document.querySelectorAll(
        ".hero-content > *, .about-section > *, .event-heading > *, .invite-card, .location-section > *, .contact-section > *:not(.contact-panel)"
    );

    const observer = new IntersectionObserver(
        entries => {

            entries
                .filter(entry => entry.isIntersecting)
                .forEach((entry, order) => {

                    const item = entry.target;

                    observer.unobserve(item);

                    item.style.animationDelay =
                        order * 110 + "ms";

                    item.classList.replace(
                        "fx-wait",
                        "fx-show"
                    );

                    item.addEventListener(
                        "animationend",
                        event => {

                            if (event.animationName === "fxShow") {

                                item.classList.remove("fx-show");

                                item.style.animationDelay = "";

                            }

                        }
                    );

                });

        },
        {
            threshold: 0.1
        }
    );

    items.forEach(item => {

        item.classList.add("fx-wait");

        observer.observe(item);

    });

}


// =====================================
// 11. COUNTDOWN
// =====================================

const eventTime = new Date(
    "2026-12-27T15:00:00+07:00"
);

const clock = document.getElementById("countdown");

const tick = () => {

    if (!clock) return;

    const seconds = Math.floor(
        (eventTime - Date.now()) / 1000
    );

    if (seconds <= 0) {

        clock.style.display = "none";

        return;

    }

    const values = {

        days: Math.floor(seconds / 86400),

        hours: Math.floor(seconds / 3600) % 24,

        minutes: Math.floor(seconds / 60) % 60,

        seconds: seconds % 60

    };

    for (const unit in values) {

        const element = clock.querySelector(
            `[data-unit="${unit}"]`
        );

        if (element) {
            element.textContent = values[unit];
        }

    }

};

if (clock) {

    tick();

    setInterval(tick, 1000);

}
