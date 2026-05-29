// === VÒNG QUAY VUI VẺ ===
// Chống chuột phải, quét khối, copy

document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
});

document.addEventListener('selectstart', function(e) {
    if (e.target.id !== 'editInput') {
        e.preventDefault();
        return false;
    }
});

document.addEventListener('dragstart', function(e) {
    e.preventDefault();
    return false;
});

document.addEventListener('copy', function(e) {
    if (e.target.id !== 'editInput') {
        e.preventDefault();
        return false;
    }
});

document.addEventListener('cut', function(e) {
    if (e.target.id !== 'editInput') {
        e.preventDefault();
        return false;
    }
});

document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'x' || e.key === 'a')) {
        if (e.target.id !== 'editInput') {
            e.preventDefault();
            return false;
        }
    }
});

const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spinBtn');
const selectFrameBtn = document.getElementById('selectFrameBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
const inputGrid = document.getElementById('inputGrid');
const resultModal = document.getElementById('resultModal');
const resultText = document.getElementById('resultText');
const okBtn = document.getElementById('okBtn');
const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

let segmentCount = 0;
let segments = [];
let currentAngle = 0;
let isSpinning = false;
let editingIndex = -1;

const colors = [
    '#FFE4B5', '#E0FFFF', '#FFF0F5', '#F0FFF0', 
    '#FFF8DC', '#E6E6FA', '#FFEFD5', '#F5FFFA',
    '#FFF5EE', '#F0F8FF', '#FAFAD2', '#FFE4E1'
];

function drawWheel() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 170;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (segmentCount === 0) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.fillStyle = '#f8f8f8';
        ctx.fill();
        ctx.strokeStyle = '#daa520';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#aaa';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Xin Chào', centerX, centerY);
        return;
    }

    const anglePerSegment = (2 * Math.PI) / segmentCount;

    for (let i = 0; i < segmentCount; i++) {
        const startAngle = currentAngle + i * anglePerSegment;
        const endAngle = startAngle + anglePerSegment;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(
            centerX + radius * Math.cos(startAngle),
            centerY + radius * Math.sin(startAngle)
        );
        ctx.strokeStyle = '#1e90ff';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.strokeStyle = '#daa520';
        ctx.lineWidth = 3;
        ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#daa520';
    ctx.lineWidth = 4;
    ctx.stroke();

    for (let i = 0; i < segmentCount; i++) {
        const midAngle = currentAngle + i * anglePerSegment + anglePerSegment / 2;
        const textRadius = radius * 0.55;
        const textX = centerX + textRadius * Math.cos(midAngle);
        const textY = centerY + textRadius * Math.sin(midAngle);

        ctx.save();
        ctx.translate(textX, textY);
        ctx.rotate(midAngle + Math.PI / 2);

        ctx.fillStyle = '#333';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        let fontSize;
        if (segmentCount <= 3) fontSize = 26;
        else if (segmentCount <= 5) fontSize = 20;
        else if (segmentCount <= 8) fontSize = 14;
        else fontSize = 11;

        ctx.font = `bold ${fontSize}px 'Segoe UI', Arial, sans-serif`;

        const text = segments[i] || String(i + 1);
        let displayText = text;
        if (text.length > 8 && segmentCount > 6) {
            displayText = text.substring(0, 6) + '...';
        } else if (text.length > 12) {
            displayText = text.substring(0, 10) + '...';
        }

        ctx.fillText(displayText, 0, 0);
        ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(centerX, centerY, 14, 0, 2 * Math.PI);
    ctx.fillStyle = '#daa520';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function createInputBoxes(count) {
    inputGrid.innerHTML = '';
    segments = [];

    for (let i = 0; i < count; i++) {
        segments.push(String(i + 1));

        const box = document.createElement('div');
        box.className = 'input-box';
        box.dataset.index = i;

        const numberSpan = document.createElement('span');
        numberSpan.className = 'box-number';
        numberSpan.textContent = i + 1;

        const contentSpan = document.createElement('span');
        contentSpan.className = 'box-content';
        contentSpan.textContent = String(i + 1);
        contentSpan.id = `box-content-${i}`;

        box.appendChild(numberSpan);
        box.appendChild(contentSpan);

        box.addEventListener('click', () => openEditModal(i));

        inputGrid.appendChild(box);
    }

    drawWheel();
}

selectFrameBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('show');
});

document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = parseInt(item.dataset.value);
        segmentCount = value;
        dropdownMenu.classList.remove('show');
        selectFrameBtn.textContent = `Khung: ${value}`;
        createInputBoxes(value);
    });
});

document.addEventListener('click', () => {
    dropdownMenu.classList.remove('show');
});

function openEditModal(index) {
    editingIndex = index;
    editInput.value = segments[index];
    editModal.classList.add('show');
    editInput.focus();
    editInput.select();
}

saveEditBtn.addEventListener('click', () => {
    const newValue = editInput.value.trim();
    if (newValue && editingIndex >= 0) {
        segments[editingIndex] = newValue;
        document.getElementById(`box-content-${editingIndex}`).textContent = newValue;
        drawWheel();
    }
    editModal.classList.remove('show');
    editingIndex = -1;
});

cancelEditBtn.addEventListener('click', () => {
    editModal.classList.remove('show');
    editingIndex = -1;
});

editInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveEditBtn.click();
    }
});

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function spinWheel() {
    if (isSpinning || segmentCount === 0) return;

    isSpinning = true;
    spinBtn.disabled = true;

    const totalDuration = 10000;
    const startTime = performance.now();

    const minSpins = 5;
    const maxSpins = 10;
    const totalSpins = minSpins + Math.random() * (maxSpins - minSpins);
    const totalRotation = totalSpins * 2 * Math.PI;

    const finalOffset = Math.random() * 2 * Math.PI;
    const targetAngle = currentAngle + totalRotation + finalOffset;

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);

        const easedProgress = easeInOutCubic(progress);

        currentAngle = currentAngle + (targetAngle - currentAngle) * easedProgress;

        currentAngle = currentAngle % (2 * Math.PI);
        if (currentAngle < 0) currentAngle += 2 * Math.PI;

        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            spinBtn.disabled = false;

            const anglePerSegment = (2 * Math.PI) / segmentCount;

            let normalizedAngle = (-currentAngle) % (2 * Math.PI);
            if (normalizedAngle < 0) normalizedAngle += 2 * Math.PI;

            const winningIndex = Math.floor(normalizedAngle / anglePerSegment);
            const winningSegment = segments[winningIndex] || String(winningIndex + 1);

            resultText.innerHTML = `Mũi Tên Chỉ Ra Là:<br><span style="font-size:1.6rem; color:#fff700;">${winningSegment}</span>`;
            resultModal.classList.add('show');
        }
    }

    requestAnimationFrame(animate);
}

spinBtn.addEventListener('click', spinWheel);

okBtn.addEventListener('click', () => {
    resultModal.classList.remove('show');
});

resultModal.addEventListener('click', (e) => {
    if (e.target === resultModal) {
        resultModal.classList.remove('show');
    }
});

editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        editModal.classList.remove('show');
        editingIndex = -1;
    }
});

drawWheel();