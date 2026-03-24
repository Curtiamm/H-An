// === DỮ LIỆU TÙY CHỈNH CỦA NGƯỜI DÙNG ===

// 1. Kịch bản Kể chuyện (Storytelling)
const storyLines = [
    "Chào cô gái bên Hàn Quốc của anh...",
    "Từ Tết đến giờ em đi, nhanh thật đấy.",
    "Bên đó xa xôi lạ lẫm, chắc em cũng vất vả cũng có nhiều điều chưa nói ra được...",
    "Tuy yêu xa, nhưng anh luôn ở đây dõi theo em.",
    "Hôm nay là sinh nhật em...",
    "Anh có một món quà nhỏ tặng em đây.",
    "Tick nút bên dưới giùm anh một phát nhé!"
];

// 2. Những câu nài nỉ khi nút Chê bỏ chạy
const teasingTexts = [
    "Bấm vào Có cơ mà đi đâu đấy?",
    "Năn nỉ đấy bấm bên này đi!",
    "Chê nữa là giận á nha!",
    "Bên này bấm phát ăn luôn nè!",
    "Đừng cố nữa lết chuột mỏi tay!",
    "Đồng ý đi người đẹp ơi!",
    "Cóooooo 💕" // Câu gốc cuối cùng
];

// 3. Thông điệp Trạm Năng Lượng (Energy Station)
const energyMessages = [
    "Chúc em yêu sinh nhật tuổi mới ngày càng xinh đẹp, bớt nhõng nhẽo lại nha! 🥰",
    "Trời Hàn Quốc có lạnh thì cũng nhớ bận ấm vào, không ốm là anh bay sang đánh đòn đấy đùa thôi xót lắm. 🤧",
    "Hôm nay học/làm có mệt không? Nhìn ảnh anh 1 phút lấy lại năng lượng này! 📸",
    "Khoảng cách địa lý không làm anh xa em được đâu, em vẫn nợ anh chầu vườn bia hôm nọ đấy! 🍦",
    "Gửi em 1000 cái ôm ấm áp từ Việt Nam! 🤗🤗",
    "Thèm lẩu Dookki gì đó thì tự túc đi nhé mai mốt về anh dẫn đi bù! 😋",
    "Cố gắng học tập tốt nhé em bé, xong sớm rồi về với anh! ✈️"
];

// Danh sách tên các file ảnh (bạn có thể thêm bớt tùy ý sau này)
// Thư mục chứa ảnh: d:\NEW PROJECT\EnergyStation\
const energyPhotos = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg"
];

// 4. Loại hoa và lời nhắn vườn hoa
const flowerTypes = ['🌸', '🌼', '🌻', '🌹', '🌷'];
const flowerMessages = [
    "Em là bông hoa dễ thương nhất trong vườn của anh. 🌸",
    "Dù xa cách, anh vẫn nghĩ đến em mỗi ngày. 🌼",
    "Cứ tỏa sáng theo cách của em nhé — anh luôn ở đây chăm ngắm! 🌻",
    "Sinh nhật tuổi mới, chúc em nở rộ như hoa. 🌹",
    "Cảm ơn em đã xuất hiện trong cuộc đời anh. 🌷"
];

// Theo dõi loại hoa đã thu thập
const collectedFlowerTypes = new Set();


// === KẾT QUẢ HIỆN TẠI TRONG DOM ===
const bgMusic = document.getElementById('bgMusic');
// Đặt âm lượng nhạc nền (0.0 đến 1.0)
if (bgMusic) {
    bgMusic.volume = 0.5;
}

// Countdown DOM
const countdownScreen = document.getElementById('countdownScreen');
const countdownTimer = document.getElementById('countdownTimer');
const countdownTitle = document.getElementById('countdownTitle');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ageCounterEl = document.getElementById('ageCounter');
const ageNumberEl = document.getElementById('ageNumber');
const btnEnterProject = document.getElementById('btnEnterProject');


const storyScreen = document.getElementById('storyScreen');
const confessionScreen = document.getElementById('confessionScreen');
const energyScreen = document.getElementById('energyScreen');

const btnStartStory = document.getElementById('btnStartStory');
const btnNextToConfess = document.getElementById('btnNextToConfess');
const typewriterText = document.getElementById('typewriterText');

const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const confessionText = document.getElementById('confessionText');

const btnCharge = document.getElementById('btnCharge');
const btnGoGarden = document.getElementById('btnGoGarden');
const energyMessageText = document.getElementById('energyMessageText');
const photoContainer = document.getElementById('photoContainer');
const energyPhoto = document.getElementById('energyPhoto');

const gardenScreen = document.getElementById('gardenScreen');
const flowers = document.querySelectorAll('.flower');
const flowerMessage = document.getElementById('flowerMessage');
const flowerMessageText = document.getElementById('flowerMessageText');
let flowerMessageTimer = null;


// === LUỒNG 0: COUNTDOWN & AGE TIMER ===
// Đặt thời gian chính xác là 00:00 ngày 25/03 theo giờ Hàn Quốc (+09:00)
// Tương đương 22:00 ngày 24/03 theo giờ Việt Nam (+07:00)
const TARGET_DATE = new Date("2026-03-25T00:00:00+09:00").getTime();
const TARGET_AGE = 22;

const countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = TARGET_DATE - now;

    if (distance <= 0) {
        clearInterval(countdownInterval);
        // Hết thời gian: Ẩn timer, hiện bộ đếm tuổi
        countdownTitle.innerText = "Giờ khắc đã điểm!";
        countdownTimer.style.display = "none";
        ageCounterEl.classList.remove("hidden");

        // Bắt đầu đếm số tuổi
        animateAgeCount();
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = days < 10 ? '0' + days : days;
    hoursEl.innerText = hours < 10 ? '0' + hours : hours;
    minutesEl.innerText = minutes < 10 ? '0' + minutes : minutes;
    secondsEl.innerText = seconds < 10 ? '0' + seconds : seconds;
}, 1000);

function animateAgeCount() {
    let currentAge = 1;
    const speed = 80; // Tốc độ đếm (ms)

    const ageInterval = setInterval(() => {
        ageNumberEl.innerText = currentAge;
        ageNumberEl.style.transform = "scale(1.2)";
        setTimeout(() => { ageNumberEl.style.transform = "scale(1)"; }, speed / 2);

        if (currentAge === TARGET_AGE) {
            clearInterval(ageInterval);
            // Hiện nút vào project
            setTimeout(() => {
                btnEnterProject.classList.remove("hidden");
                shootConfetti(); // Bắn pháo hoa chào tuổi mới
            }, 500);
        } else {
            currentAge++;
        }
    }, speed);
}

// === LUỒNG 1: KỂ CHUYỆN ===
btnEnterProject.addEventListener('click', () => {
    countdownScreen.classList.remove('active');

    // Bắt đầu phát nhạc
    if (bgMusic) {
        bgMusic.play().catch(error => {
            console.log("Trình duyệt chặn autoplay âm thanh. Vui lòng tương tác thêm với trang.", error);
        });
    }

    setTimeout(() => {
        countdownScreen.classList.add('hidden');
        storyScreen.classList.remove('hidden');
        document.getElementById('storyContent').classList.remove('hidden');
        setTimeout(() => storyScreen.classList.add('active'), 50);

        playStoryTellingEffect(storyLines, () => {
            // Sau khi kể chuyện xong, hiện nút đi tiếp
            btnNextToConfess.classList.remove('hidden');
        });
    }, 1500); // Đợi màn Countdown mờ hẳn
});

function playStoryTellingEffect(lines, onComplete) {
    const container = document.getElementById('storyContent');
    container.innerHTML = '';

    let lineIndex = 0;

    function showNextLine() {
        if (lineIndex < lines.length) {
            const p = document.createElement('p');
            p.innerHTML = lines[lineIndex];
            p.className = 'story-line';
            container.appendChild(p);

            // Xóa bớt dòng cũ nếu quá nhiều để tránh dài trang (giữ tối đa 3 dòng)
            if (container.children.length > 3) {
                container.removeChild(container.firstChild);
            }

            // Thời gian chờ linh hoạt theo độ dài câu
            const waitTime = Math.max(2500, lines[lineIndex].length * 70);

            lineIndex++;
            setTimeout(showNextLine, waitTime);
        } else {
            setTimeout(onComplete, 1000);
        }
    }

    showNextLine();
}

btnNextToConfess.addEventListener('click', () => {
    // Chuyển sang màn 2
    storyScreen.classList.remove('active');
    setTimeout(() => {
        storyScreen.classList.add('hidden');
        document.body.classList.add('colorful-bg'); // Đổi từ nền đen sang màu sắc

        confessionScreen.classList.remove('hidden');
        setTimeout(() => confessionScreen.classList.add('active'), 50);
    }, 1500); // Đợi màn 1 mờ hẳn
});

// === LUỒNG 2: TỎ TÌNH TRỐN TÌM ===
let teaseIndex = 0;

function moveBtnNo(e) {
    if (e) e.preventDefault();
    // Di chuyển nút ra Body
    if (btnNo.parentElement !== document.body) {
        btnNo.style.width = btnNo.offsetWidth + 'px';
        btnNo.style.height = btnNo.offsetHeight + 'px';
        document.body.appendChild(btnNo);
    }

    const padding = 50;
    const maxX = window.innerWidth - btnNo.offsetWidth - padding * 2;
    const maxY = window.innerHeight - btnNo.offsetHeight - padding * 2;

    const randomX = Math.floor(Math.random() * maxX) + padding;
    const randomY = Math.floor(Math.random() * maxY) + padding;

    btnNo.style.position = 'fixed';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
    btnNo.style.zIndex = '999';

    // Thay đổi chữ nút Có (nài nỉ)
    btnYes.innerText = teasingTexts[teaseIndex];
    teaseIndex = (teaseIndex + 1) % teasingTexts.length; // Lặp lại mảng nếu hết
}

btnNo.addEventListener('mouseover', moveBtnNo);
btnNo.addEventListener('touchstart', moveBtnNo, { passive: false });
btnNo.addEventListener('click', moveBtnNo);

// Khi nhấn Có
btnYes.addEventListener('click', () => {
    // Dọn dẹp nút No nếu nó đang ở ngoài body
    if (btnNo.parentElement === document.body) {
        document.body.removeChild(btnNo);
    }

    // Đổi chữ và bắn pháo hoa
    confessionText.innerText = "Trời ơi thích em nhấttt! Quà sinh nhật chưa dừng ở đây đâu nhé! ❤️🥰";
    btnYes.style.display = 'none';
    btnNo.style.display = 'none';

    shootConfetti();

    // Chờ 4s (pháo hoa rơi xong) rồi chuyển sang màn Trạm Năng Lượng
    setTimeout(() => {
        confessionScreen.classList.remove('active');
        setTimeout(() => {
            confessionScreen.classList.add('hidden');
            energyScreen.classList.remove('hidden');
            setTimeout(() => energyScreen.classList.add('active'), 50);
        }, 1500);
    }, 4500);
});

// === LUỒNG 3: TRẠM NĂNG LƯỢNG ===
let lastMessageIndex = -1;
let currentPhotoIndex = 0; // Thay đổi logic chọn ảnh sang theo thứ tự
let isPhase2 = false; // Cờ kiểm tra xem đã qua màn kết chưa

// Quản lý slot gacha hoa
let totalSlots = 8;
let availableSlots = [];
let currentSlotCycle = 0;

function refillSlots() {
    // Tính toán số slot dựa trên chiều rộng màn hình (mỗi hoa chiếm khoảng 45px rớt lại)
    totalSlots = Math.max(5, Math.floor(window.innerWidth / 45));
    availableSlots = Array.from({ length: totalSlots }, (_, i) => i);
    // Fisher-Yates shuffle
    for (let i = availableSlots.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableSlots[i], availableSlots[j]] = [availableSlots[j], availableSlots[i]];
    }
}
refillSlots();

// Cập nhật lại slot nếu người dùng xoay điện thoại hoặc đổi size web
window.addEventListener('resize', () => {
    if (availableSlots.length === 0) refillSlots();
});

let guaranteedFlowers = [...flowerTypes];
for (let i = guaranteedFlowers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [guaranteedFlowers[i], guaranteedFlowers[j]] = [guaranteedFlowers[j], guaranteedFlowers[i]];
}

btnCharge.addEventListener('click', () => {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * energyMessages.length);
    } while (randomIndex === lastMessageIndex && energyMessages.length > 1);

    lastMessageIndex = randomIndex;

    // Chọn ảnh theo đúng thứ tự 1, 2, 3, 4, 5...
    const selectedPhoto = energyPhotos[currentPhotoIndex];

    // Tăng chỉ số index lên 1 để lần bấm sau ra ảnh tiếp theo.
    // Nếu đã đến ảnh cuối cùng, quay lại ảnh số 1 (index 0)
    currentPhotoIndex = (currentPhotoIndex + 1) % energyPhotos.length;

    // Tạo góc xoay ngẫu nhiên cho ảnh
    const randomRotation = Math.floor(Math.random() * 21) - 10;

    // Đổi chữ và ảnh NGAY LẬP TỨC (Thêm dấu ?v= để phá cache ảnh triệt để)
    energyMessageText.innerText = energyMessages[randomIndex];
    energyPhoto.src = selectedPhoto + "?v=" + new Date().getTime();

    photoContainer.classList.remove('hidden');
    photoContainer.style.setProperty('--rotation', randomRotation);

    // Reset animation if needed (để tạo cảm giác nảy nhẹ lên mỗi lần bấm)
    photoContainer.style.transform = 'scale(0.95)';
    setTimeout(() => {
        photoContainer.style.transform = `scale(1) rotate(${randomRotation}deg)`;
    }, 10); // Cực nhanh

    // Pháo hoa nhỏ nhỏ ăn mừng
    confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.6 },
        colors: ['#ff8fa3', '#ffb3c6', '#ffffff']
    });

    // Mọc hoa ra màn hình Energy Station
    let selectedEmoji, selectedTypeIndex;
    if (guaranteedFlowers.length > 0) {
        selectedEmoji = guaranteedFlowers.pop();
        selectedTypeIndex = flowerTypes.indexOf(selectedEmoji);
    } else {
        selectedTypeIndex = Math.floor(Math.random() * flowerTypes.length);
        selectedEmoji = flowerTypes[selectedTypeIndex];
    }

    spawnGachaFlower(selectedEmoji, selectedTypeIndex);
});

// Spawn cây mọc từ dưới lên trên màn Energy Station
let gachaPlantCount = 0;

function spawnGachaFlower(emoji, typeIndex) {
    const plant = document.createElement('div');
    plant.className = 'gacha-plant';

    // Đầu hoa (emoji)
    const head = document.createElement('div');
    head.className = 'plant-emoji';
    head.textContent = emoji;

    // Thay vì div thẳng, dùng SVG uốn cong
    const stemWrapper = document.createElement('div');

    // Tạo thân hoa uốn lượn ngẫu nhiên
    const curveDirection = Math.random() > 0.5 ? 1 : -1;
    const svgWidth = 60;
    const endX = svgWidth / 2; // X xuất phát từ giữa (30)
    const controlX = endX + (18 * curveDirection); // Uốn lượn nhẹ nhàng

    // Nếu là điện thoại thì dài hơn để vọt qua nút bấm
    const isMobile = window.innerWidth <= 600;
    const minHeight = isMobile ? 120 : 80;
    const stemHeight = Math.floor(Math.random() * 60) + minHeight;

    // Hàm tính điểm (x, y) trên đường cong Bezier bậc 2 để gắn lá
    function getBezierX(t) {
        return Math.pow(1 - t, 2) * endX + 2 * (1 - t) * t * controlX + Math.pow(t, 2) * endX;
    }

    // Lá 1 ở vị trí 70% từ trên xuống (t = 0.3)
    const t1 = 0.3;
    const l1Y = stemHeight * 0.7;
    const l1X = getBezierX(t1);

    // Lá 2 ở vị trí 45% từ trên xuống (t = 0.55)
    const t2 = 0.55;
    const l2Y = stemHeight * 0.45;
    const l2X = getBezierX(t2);

    stemWrapper.innerHTML = `
    <svg width="${svgWidth}" height="${stemHeight}" viewBox="0 0 ${svgWidth} ${stemHeight}" class="stem-svg">
        <defs>
            <linearGradient id="stemGrad-${gachaPlantCount}" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stop-color="#3a7d44" />
                <stop offset="100%" stop-color="#7ec87a" />
            </linearGradient>
        </defs>
        <path d="M${endX},${stemHeight} Q${controlX},${stemHeight / 2} ${endX},0" fill="transparent" stroke="url(#stemGrad-${gachaPlantCount})" stroke-width="4" stroke-linecap="round" class="stem-path" />
        <path d="M${l1X},${l1Y} Q${l1X - 15},${l1Y - 5} ${l1X - 12},${l1Y - 15} Q${l1X - 5},${l1Y - 15} ${l1X},${l1Y - 2}" fill="#5cb85c" class="plant-leaf" style="transform-origin: ${l1X}px ${l1Y}px; animation-delay: 0.6s" />
        <path d="M${l2X},${l2Y} Q${l2X + 15},${l2Y - 5} ${l2X + 12},${l2Y - 15} Q${l2X + 5},${l2Y - 15} ${l2X},${l2Y - 2}" fill="#4cae4c" class="plant-leaf" style="transform-origin: ${l2X}px ${l2Y}px; animation-delay: 0.8s" />
    </svg>`;

    plant.appendChild(head);
    plant.appendChild(stemWrapper);

    // Tính toán chỗ mọc
    if (availableSlots.length === 0) {
        refillSlots();
        currentSlotCycle++;
    }
    const slotIndex = availableSlots.pop();
    const slotWidth = 100 / totalSlots;
    const minLeft = slotIndex * slotWidth;
    const x = minLeft + Math.random() * (slotWidth * 0.4);
    plant.style.left = x + '%';

    // Layering khi mọc nhiều chu kỳ
    const zIndexBase = currentSlotCycle % 2 === 0 ? 20 : 18;
    plant.style.zIndex = zIndexBase;

    // Thay đổi chút xíu kích thước cho đa dạng
    const scale = 0.85 + Math.random() * 0.3;
    plant.style.setProperty('--plant-scale', scale);

    // Khác biệt chiều cao nhẹ
    plant.style.bottom = (currentSlotCycle * -8) + (Math.random() * 5) + 'px';

    // Set animation delay
    const swayDelay = Math.random() * 2;
    plant.style.animationDelay = swayDelay + 's';

    energyScreen.appendChild(plant);
    gachaPlantCount++;

    // Track loại hoa thu thập
    collectedFlowerTypes.add(typeIndex);

    // Nếu đủ 5 loại → mở khoá nút vườn hoa
    if (!isPhase2 && collectedFlowerTypes.size === flowerTypes.length && btnGoGarden.classList.contains('hidden')) {
        setTimeout(() => {
            btnGoGarden.classList.remove('hidden');
            btnGoGarden.classList.add('btn-garden-unlock');
            // Ẩn dòng lưu ý khi đã mở khóa
            const gardenHint = document.getElementById('gardenHint');
            if (gardenHint) gardenHint.classList.add('hidden');
        }, 800);
    }
}

// Nút chuyển sang Vườn Hoa
btnGoGarden.addEventListener('click', () => {
    energyScreen.classList.remove('active');
    setTimeout(() => {
        energyScreen.classList.add('hidden');
        gardenScreen.classList.remove('hidden');
        setTimeout(() => {
            gardenScreen.classList.add('active');
            bloomFlowersSequentially();
        }, 50);
    }, 1500);
});

// Hoa nở lần lượt khi vào màn Vườn Hoa
function bloomFlowersSequentially() {
    flowers.forEach((flower, i) => {
        setTimeout(() => {
            flower.classList.add('bloomed');
        }, i * 250);
    });
}

// Click hoa → hiện lời nhắn
const clickedFlowers = new Set();
let isEnding = false;

flowers.forEach((flower) => {
    flower.addEventListener('click', () => {
        if (isEnding) return; // Khoá bấm nếu đang chuẩn bị qua màn kết

        const index = parseInt(flower.dataset.index);
        const msg = flowerMessages[index];

        // Pop animation
        flower.classList.remove('clicked');
        void flower.offsetWidth; // reflow để restart animation
        flower.classList.add('clicked');

        // Hiện lời nhắn
        flowerMessageText.innerText = msg;
        flowerMessage.classList.remove('hidden');

        // Confetti nhỏ dễ thương
        confetti({
            particleCount: 25,
            spread: 50,
            origin: { y: 0.5 },
            colors: ['#ff8fa3', '#a8edbd', '#ffe066', '#c2b5f5']
        });

        clearTimeout(flowerMessageTimer);

        // END SCREEN CHECK
        clickedFlowers.add(index);
        if (clickedFlowers.size === 5) {
            isEnding = true;
            // Cho xem tin nhắn cuối khoảng 2.5s rồi chuyển màn kết
            flowerMessageTimer = setTimeout(() => {
                gardenScreen.classList.remove('active');
                setTimeout(() => {
                    gardenScreen.classList.add('hidden');
                    const endScreen = document.getElementById('endScreen');
                    endScreen.classList.remove('hidden');
                    setTimeout(() => {
                        endScreen.classList.add('active');
                        shootConfetti();
                        setTimeout(shootConfetti, 500); // Bắn bục rực rỡ x2
                    }, 50);
                }, 1500);
            }, 2500);
        } else {
            // Tự ẩn sau 3s nếu chưa đủ
            flowerMessageTimer = setTimeout(() => {
                flowerMessage.classList.add('hidden');
            }, 3000);
        }
    });
});

document.getElementById('btnRestart').addEventListener('click', () => {
    // Lưu lại chiến tích phá đảo
    localStorage.setItem('secretGardenUnlocked', 'true');
    const btnSecret = document.getElementById('btnSecretGarden');
    if (btnSecret) btnSecret.classList.remove('hidden');

    const endScreen = document.getElementById('endScreen');
    endScreen.classList.remove('active');

    setTimeout(() => {
        endScreen.classList.add('hidden');

        // Mở lại trạm năng lượng
        const energyScreen = document.getElementById('energyScreen');
        energyScreen.classList.remove('hidden');

        // Bật Phase 2 (Chỉ trồng và tưới hoa)
        isPhase2 = true;
        document.getElementById('btnCharge').classList.add('hidden');
        document.getElementById('btnGoGarden').classList.add('hidden');

        document.getElementById('btnPlantMore').classList.remove('hidden');
        document.getElementById('btnWater').classList.remove('hidden');

        // Cập nhật lời nhắn
        document.getElementById('energyMessageText').innerHTML = "Trạm năng lượng giờ đã thành khu vườn nhỏ của hai đứa mình rồi! 🥰<br>Hãy chăm sóc nó thật tốt nhé!";

        setTimeout(() => {
            energyScreen.classList.add('active');
        }, 50);
    }, 1000);
});

// Chức năng của Phase 2
document.getElementById('btnPlantMore').addEventListener('click', () => {
    // Random chọn hoa
    let index;
    if (guaranteedFlowers.length > 0) {
        index = flowerTypes.indexOf(guaranteedFlowers.pop());
    } else {
        index = Math.floor(Math.random() * flowerTypes.length);
    }

    spawnGachaFlower(flowerTypes[index], index);

    document.getElementById('energyMessageText').innerHTML = "Vừa mọc thêm một bông hoa xinh xắn! 🌱<br>Trạm năng lượng tươi tắn hơn hẳn!";
    confetti({
        particleCount: 20, spread: 40, origin: { y: 0.8 },
        colors: ['#a8edbd', '#5cb85c', '#ffe066']
    });
});

document.getElementById('btnWater').addEventListener('click', () => {
    // 1. Lôi xô nước ra
    let can = document.getElementById('wateringCan');
    if (!can) {
        can = document.createElement('div');
        // Vẽ 1 chiếc xô nhỏ nhắn bằng SVG lộn ngược thay vì dùng emoji dễ bị lỗi font
        can.innerHTML = `
        <svg viewBox="0 0 64 64" width="80" height="80">
            <!-- Quai xô -->
            <path d="M16 24 Q32 2 48 24" fill="none" stroke="#e0e0e0" stroke-width="4" stroke-linecap="round"/>
            <!-- Thân xô màu xanh dương nhạt -->
            <path d="M16 24 L22 56 Q32 60 42 56 L48 24 Z" fill="#4ea8de"/>
            <!-- Miệng xô bên trong -->
            <ellipse cx="32" cy="24" rx="16" ry="6" fill="#0077b6"/>
            <!-- Nước sóng sánh bên trong -->
            <ellipse cx="32" cy="25" rx="14" ry="4" fill="#90e0ef"/>
        </svg>`;
        can.id = 'wateringCan';
        document.getElementById('energyScreen').appendChild(can);
    }

    can.style.display = 'block';

    // Kích hoạt xô bắt đầu tưới (CSS sẽ lo chuyển động từ trái sang phải)
    can.classList.remove('pouring');
    void can.offsetWidth; // Reflow
    can.classList.add('pouring');

    // 2. Chảy nước (Bắn confetti di chuyển từ trái sang phải)
    const duration = 3000;
    const start = Date.now();
    const end = start + duration;
    const colors = ['#42a5f5', '#81d4fa', '#e1f5fe'];

    (function frame() {
        const now = Date.now();
        const progress = (now - start) / duration; // 0.0 -> 1.0

        // Tính toán toạ độ x của xô (Di chuyển từ -10% đến 110%)
        const currentX = -0.1 + (progress * 1.2);

        confetti({
            particleCount: 5,
            angle: 270,
            spread: 30,
            origin: { x: currentX, y: 0.35 },
            startVelocity: 25,
            gravity: 1.2,
            shapes: ['circle'],
            colors: colors,
            ticks: 80,
            disableForReducedMotion: true,
            zIndex: 40
        });

        if (now < end) {
            requestAnimationFrame(frame);
        } else {
            // Cất bình tưới
            can.classList.remove('pouring');
            can.style.display = 'none';

            // 3. Tưới xong: Hoa rực rỡ và đọng nước ngẫu nhiên
            const plants = document.querySelectorAll('.gacha-plant');
            const unwateredPlants = Array.from(plants).filter(p => !p.classList.contains('watered'));

            if (unwateredPlants.length > 0) {
                // Chọn ngẫu nhiên ~40% hoa chưa được tưới để gắn giọt nước (Tối thiểu 1)
                const countToWater = Math.max(1, Math.floor(unwateredPlants.length * 0.4));
                const shuffled = unwateredPlants.sort(() => 0.5 - Math.random());
                const selected = shuffled.slice(0, countToWater);

                selected.forEach(plant => {
                    plant.classList.add('watered'); // CSS v14 sẽ tô sáng lá

                    const drop = document.createElement('div');
                    drop.className = 'water-drop';
                    drop.innerText = '💧';
                    // Tọa độ bám đâu đó khúc giữa thân
                    drop.style.left = (Math.random() * 20 + 20) + 'px';
                    drop.style.bottom = (Math.random() * 50 + 40) + 'px';
                    plant.appendChild(drop);
                });
            }

            // Nhún bung xoã tất cả hoa ăn mừng
            plants.forEach(plant => {
                plant.classList.remove('water-bounce');
                void plant.offsetWidth;
                plant.classList.add('water-bounce');
            });

            document.getElementById('energyMessageText').innerHTML = "Đã tưới dòng nước mát rượi! 💦✨<br>Nhìn mấy nụ hoa đọng sương rực rỡ chưa kìa!";
        }
    }());
});

// Hàm hỗ trợ pháo hoa lớn
function shootConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5, angle: 60, spread: 55, origin: { x: 0 },
            colors: ['#ff8fa3', '#ffb3c6', '#ff4d6d', '#ffffff']
        });
        confetti({
            particleCount: 5, angle: 120, spread: 55, origin: { x: 1 },
            colors: ['#ff8fa3', '#ffb3c6', '#ff4d6d', '#ffffff']
        });

        if (Date.now() < end) requestAnimationFrame(frame);
    }());
}

// === BÍ MẬT: MỞ KHÓA TRỰC TIẾP VƯỜN HOA TỪ MÀN HÌNH CHÍNH ===
if (localStorage.getItem('secretGardenUnlocked') === 'true') {
    const btnSecret = document.getElementById('btnSecretGarden');
    if (btnSecret) btnSecret.classList.remove('hidden');
}

const btnSecretGarden = document.getElementById('btnSecretGarden');
if (btnSecretGarden) {
    btnSecretGarden.addEventListener('click', () => {
        // Tắt nhạc nền nếu đang phát
        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic) {
            bgMusic.pause();
            bgMusic.currentTime = 0;
        }

        // Ẩn màn đếm ngược
        const countdownScreen = document.getElementById('countdownScreen');
        countdownScreen.classList.remove('active');
        countdownScreen.classList.add('hidden');

        // Vào thẳng Phase 2
        isPhase2 = true;
        const energyScreen = document.getElementById('energyScreen');
        energyScreen.classList.remove('hidden');

        document.getElementById('btnCharge').classList.add('hidden');
        document.getElementById('btnGoGarden').classList.add('hidden');
        document.getElementById('btnPlantMore').classList.remove('hidden');
        document.getElementById('btnWater').classList.remove('hidden');

        document.getElementById('energyMessageText').innerHTML = "Chào cô chủ nhỏ đã quay trở lại khu vườn bí mật! 🥰<br>Hôm nay em muốn trồng thêm hoa hay tưới nước nào?";

        // Mọc mồi 5 bông hoa cho vườn đỡ trống
        for (let i = 0; i < 5; i++) {
            let idx = Math.floor(Math.random() * flowerTypes.length);
            spawnGachaFlower(flowerTypes[idx], idx);
        }

        setTimeout(() => {
            energyScreen.classList.add('active');
            // Cắt thời gian chờ animation nở hoa để nó hiện ngay lập tức
            const plants = document.querySelectorAll('.gacha-plant');
            plants.forEach(p => {
                p.style.animationDelay = '0s';
                const emoji = p.querySelector('.plant-emoji');
                if (emoji) emoji.style.animationDelay = '0s';
            });
        }, 50);
    });
}
