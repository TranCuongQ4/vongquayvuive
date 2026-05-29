// === HƯỚNG DẪN SỬ DỤNG ===
// File này quản lý modal Hướng Dẫn

document.addEventListener('DOMContentLoaded', function() {
    const huongDanBtn = document.getElementById('huongDanBtn');
    const huongDanModal = document.getElementById('huongDanModal');
    const daHieuBtn = document.getElementById('daHieuBtn');

    // Mở modal Hướng Dẫn khi nhấn button
    huongDanBtn.addEventListener('click', function() {
        huongDanModal.classList.add('show');
    });

    // Đóng modal khi nhấn "Đã Hiểu"
    daHieuBtn.addEventListener('click', function() {
        huongDanModal.classList.remove('show');
    });

    // Đóng modal khi nhấn ra ngoài
    huongDanModal.addEventListener('click', function(e) {
        if (e.target === huongDanModal) {
            huongDanModal.classList.remove('show');
        }
    });

    // Đóng modal khi nhấn phím Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && huongDanModal.classList.contains('show')) {
            huongDanModal.classList.remove('show');
        }
    });
});