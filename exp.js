/* =======================
   PHẦN MÔ PHỎNG & QUẢ CẦU
   ======================= */

// Lưu tham chiếu canvas khi đã render (nằm trong selectedCard)
let phaseCanvas, pctx, partState = "solid";
let particles = [];
const GRID_COLS = 10, GRID_ROWS = 10, SPACING = 20;
const OFFSET_X = 60, OFFSET_Y = 40;

// Tạo hạt
class Particle {
    constructor(x, y) {
        this.baseX = x; this.baseY = y;
        this.x = x; this.y = y;
        this.vx = 0; this.vy = 0;
        this.r = 5;
    }
    update() {
        if (partState === "solid") {
            this.x = this.baseX + Math.sin(Date.now() * 0.004 + this.baseX) * 1.5;
            this.y = this.baseY + Math.cos(Date.now() * 0.004 + this.baseY) * 1.5;
        } else if (partState === "liquid") {
            const top = 80, bottom = 250, left = 0, right = 300;
            this.vx += (Math.random() - 0.5) * 0.35;
            this.vy += (Math.random() - 0.5) * 0.35;
            this.x += this.vx; this.y += this.vy;
            if (this.y < top) this.y = top;
            if (this.y > bottom) this.y = bottom;
            if (this.x < left) this.x = left;
            if (this.x > right) this.x = right;
            this.vx *= 0.98; this.vy *= 0.98;
        } else {
            // gas
            this.vx += (Math.random() - 0.5) * 0.9;
            this.vy += (Math.random() - 0.5) * 0.9;
            this.x += this.vx; this.y += this.vy;
            if (this.x < 10 || this.x > phaseCanvas.width - 10) this.vx *= -1;
            if (this.y < 10 || this.y > phaseCanvas.height - 10) this.vy *= -1;
            this.vx *= 0.99; this.vy *= 0.99;
        }
    }
    draw() {
        pctx.beginPath();
        pctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        pctx.fillStyle = "rgba(150, 235, 255, .85)";
        pctx.fill();
    }
}

function initParticles() {
    particles = [];
    if (!phaseCanvas) return;
    const startX = OFFSET_X, startY = OFFSET_Y;
    for (let i = 0; i < GRID_COLS; i++) {
        for (let j = 0; j < GRID_ROWS; j++) {
            const x = startX + i * SPACING;
            const y = startY + j * SPACING;
            particles.push(new Particle(x, y));
        }
    }
}

function paintLiquidSurface() {
    if (partState !== "liquid") return;
    pctx.beginPath();
    pctx.moveTo(24, 80);
    pctx.lineTo(phaseCanvas.width - 24, 80);
    pctx.strokeStyle = "rgba(120,220,255,.45)";
    pctx.lineWidth = 2;
    pctx.stroke();
}

function animate() {
    if (!phaseCanvas) return;
    pctx.clearRect(0, 0, phaseCanvas.width, phaseCanvas.height);
    paintLiquidSurface();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}

// Đổi trạng thái hiển thị + phát sáng của quả cầu
function setCrystalPhaseUI(phaseText) {
    const phaseEl = document.getElementById("crystalPhase");
    if (phaseEl) phaseEl.textContent = phaseText;

    // đổi viền bóng theo trạng thái
    const ball = document.querySelector(".crystal-ball");
    if (!ball) return;

    const map = {
        "Rắn": "0 0 32px rgba(70,170,255,.35), 0 0 76px rgba(70,170,255,.25)",
        "Lỏng": "0 0 32px rgba(0,240,255,.45), 0 0 76px rgba(0,240,255,.28)",
        "Khí": "0 0 36px rgba(150,255,255,.55), 0 0 84px rgba(150,255,255,.35)",
        "—": "0 0 28px rgba(0,230,255,.35), 0 0 60px rgba(0,160,200,.25)"
    };
    ball.style.boxShadow =
        `inset -18px -18px 30px rgba(255,255,255,.18),
     inset 16px 16px 30px rgba(0,0,0,.45),
     ${map[phaseText] || map["—"]}`;
}

/* =======================
   HÀM MÔ PHỎNG CHUYỂN PHA
   ======================= */
/**
 * NT: { tChay, tSoi, loai, c, Lf, Lv, tSoftMin, tSoftMax } (đơn vị c J/g°C, Lf/Lv J/g)
 * T0, T1 (°C), Qps (J/s), mass (g)
 */
function simulatePhaseChange(NT, T0, T1, Qps, mass = 100) {
    const { tChay, tSoi, loai, c, Lf, Lv, tSoftMin, tSoftMax } = NT;
    let totalQ = 0;
    let Tend = T1;

    if (loai === "Vô định hình") {
        if (tSoftMin == null || tSoftMax == null) {
            return { phase: "Không xác định", totalQ: 0, time: 0, note: "Thiếu vùng mềm hóa" };
        }
        totalQ = Math.abs(Tend - T0) * c * mass;
        const phase = (Tend < tSoftMin) ? "Rắn" : (Tend <= tSoftMax ? "Lỏng" : "Khí");
        return { phase, totalQ: +totalQ.toFixed(2), time: +(totalQ / Qps).toFixed(2) };
    }

    // Kết tinh
    if (tChay == null || tSoi == null || Lf == null || Lv == null) {
        return { phase: "Không xác định", totalQ: 0, time: 0, note: "Thiếu tChay/tSoi/Lf/Lv" };
    }

    let currentT = T0;

    if (Tend > T0) {
        // 1) Tăng nhiệt dưới tChay
        if (currentT < tChay) {
            const dT = Math.min(tChay, Tend) - currentT;
            totalQ += dT * c * mass;
            currentT += dT;
            if (Tend > tChay) { totalQ += Lf * mass; currentT = tChay; }
        }
        // 2) Trong pha lỏng đến tSoi
        if (currentT >= tChay && currentT < tSoi) {
            const dT = Math.min(tSoi, Tend) - currentT;
            totalQ += dT * c * mass;
            currentT += dT;
            if (Tend > tSoi) { totalQ += Lv * mass; currentT = tSoi; }
        }
        // 3) Trên tSoi (khí)
        if (currentT >= tSoi) {
            const dT = Tend - currentT;
            totalQ += dT * c * mass;
        }
    } else {
        // Giảm nhiệt có tính tỏa ẩn nhiệt
        if (T0 > tSoi) {
            totalQ += (T0 - Math.max(tSoi, Tend)) * c * mass;
            if (Tend < tSoi) {
                totalQ += Lv * mass;
                totalQ += (tSoi - Math.max(tChay, Tend)) * c * mass;
            }
            if (Tend < tChay) totalQ += Lf * mass + (tChay - Tend) * c * mass;
        } else if (T0 > tChay) {
            totalQ += (T0 - Math.max(tChay, Tend)) * c * mass;
            if (Tend < tChay) {
                totalQ += Lf * mass;
                totalQ += (tChay - Tend) * c * mass;
            }
        } else {
            totalQ += (T0 - Tend) * c * mass;
        }
    }


    const phase = (Tend < tChay) ? "Rắn" : (Tend < tSoi ? "Lỏng" : "Khí");
    return { phase, totalQ: +totalQ.toFixed(2), time: +(totalQ / Qps).toFixed(2) };
}

/* =======================
   KẾT NỐI UI & LOGIC
   ======================= */

function divNT() {
    const NTCurrent = JSON.parse(localStorage.getItem("NTCurrent"));
    if (!NTCurrent) { alert("Chưa có chất nào được chọn!"); return; }

    // Hiển thị bảng mô phỏng (ở giữa) — ở đây chỉ giữ chỗ vì quả cầu nằm bên phải
    const container = document.getElementById("Bang");
    if (!container) return;

    container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${NTCurrent.name}</h3>
      <div class="placeholder-text">
        <p>Hãy nhập số liệu ở panel <strong>Số liệu mô phỏng</strong> (bên trái) rồi nhấn <strong>Xác nhận</strong>.</p>
      </div>
    </div>
  `;

    // Cập nhật info bên phải
    const saved = JSON.parse(localStorage.getItem("NTCurrent"));
    if (saved) {
        const nameEl = document.getElementById("crystalName");
        if (nameEl) nameEl.textContent = saved.name;
    }

    // Chuẩn bị canvas trong quả cầu sau khi selectedCard đã hiển thị
    setTimeout(() => {
        phaseCanvas = document.getElementById("phaseCanvas");
        if (phaseCanvas) {
            pctx = phaseCanvas.getContext("2d");
            partState = "solid";
            initParticles();
            animate();
            setCrystalPhaseUI("—");
        }
    }, 0);
}

// Nút XÁC NHẬN
function handleSimulation() {
    const NT = JSON.parse(localStorage.getItem("NTCurrent"));
    if (!NT) return alert("Bạn chưa chọn chất nào!");

    const T0 = parseFloat(document.getElementById("Statistical-t0").value);
    const T1 = parseFloat(document.getElementById("Statistical-t1").value);
    const m = parseFloat(document.getElementById("Statistical-m").value);
    const Qps = parseFloat(document.getElementById("Statistical-qps").value);

    if ([T0, T1, m, Qps].some(v => isNaN(v))) {
        alert("Vui lòng nhập đủ: T0, T1, m (g), Qps (J/s)");
        return;
    }

    const result = simulatePhaseChange(NT, T0, T1, Qps, m);

    // Cập nhật card giữa
    const Bang = document.getElementById("Bang");
    Bang.innerHTML = `
    <div class="card" style="width: 100%; height: 100%;">
      <h3 class="card-title">Kết quả mô phỏng</h3>
      <div class="info-list">
        <div class="row"><div class="key">Chất</div><div class="val">${NT.name}</div></div>
        <div class="row"><div class="key">Trạng thái cuối</div><div class="val">${result.phase}</div></div>
        <div class="row"><div class="key">Nhiệt lượng cần</div><div class="val">${result.totalQ} J</div></div>
        <div class="row"><div class="key">Thời gian dự kiến</div><div class="val">${result.time} s</div></div>
      </div>
    </div>
  `;

    // Đổi hiệu ứng quả cầu + particle state
    setCrystalPhaseUI(result.phase);
    partState = (result.phase === "Rắn") ? "solid" : (result.phase === "Lỏng" ? "liquid" : "gas");
}

// Lắng nghe DOM sẵn sàng — gắn nút, khởi tạo quả cầu nếu có chất
window.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnRun");
    if (btn) btn.addEventListener("click", handleSimulation);

    // Nếu đã có chất từ trước -> dựng quả cầu ngay
    const saved = localStorage.getItem("NTCurrent");
    if (saved) {
        const nt = JSON.parse(saved);
        const nameEl = document.getElementById("crystalName");
        if (nameEl) nameEl.textContent = nt.name;

        setTimeout(() => {
            phaseCanvas = document.getElementById("phaseCanvas");
            if (phaseCanvas) {
                pctx = phaseCanvas.getContext("2d");
                partState = "solid";
                initParticles();
                animate();
                setCrystalPhaseUI("—");
            }
        }, 0);
    }

    // Khi người dùng bấm vào vùng gợi ý trong Search -> hiển thị bảng giữa + quả cầu
    const sugg = document.getElementById("suggestionCards");
    if (sugg) {
        sugg.addEventListener("click", () => {
            // render bảng giữa
            divNT();
        });
    }
});
