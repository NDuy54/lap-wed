// Danh sách chất NT có thể thay đổi
const NTList = [
    {
        STT: 1, name: "Nước", CT: "H₂O", c: 4.18, tSoi: 100, tChay: 0, Lf: 334, Lv: 2260,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 2, name: "Sắt", CT: "Fe", c: 0.45, tSoi: 2861, tChay: 1538, Lf: 272, Lv: 6090,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 3, name: "Nhôm", CT: "Al", c: 0.9, tSoi: 2519, tChay: 660, Lf: 396, Lv: 10500,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 4, name: "Thủy tinh", CT: "SiO₂ (glass)", c: 0.84, tSoi: null, tChay: null, Lf: null, Lv: null,
        tSoftMin: 600, tSoftMax: 850, loai: "Vô định hình"
    },
    {
        STT: 5, name: "Nhựa PE", CT: "–[CH₂–CH₂]–", c: 1.9, tSoi: null, tChay: null, Lf: null, Lv: null,
        tSoftMin: 110, tSoftMax: 130, loai: "Vô định hình"
    },
    {
        STT: 6, name: "Đồng", CT: "Cu", c: 0.385, tSoi: 2562, tChay: 1085, Lf: 205, Lv: 4730,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 7, name: "Vàng", CT: "Au", c: 0.129, tSoi: 2856, tChay: 1064, Lf: 65, Lv: 1570,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 8, name: "Bạc", CT: "Ag", c: 0.24, tSoi: 2162, tChay: 961.8, Lf: 105, Lv: 2350,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 9, name: "Chì", CT: "Pb", c: 0.129, tSoi: 1749, tChay: 327.5, Lf: 24.5, Lv: 871,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 10, name: "Kẽm", CT: "Zn", c: 0.387, tSoi: 907, tChay: 419.5, Lf: 112, Lv: 1650,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 11, name: "Carbon (than chì)", CT: "C", c: 0.71, tSoi: 4827, tChay: 3550, Lf: 105, Lv: 7100,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 12, name: "Silicon", CT: "Si", c: 0.705, tSoi: 3265, tChay: 1414, Lf: 50.2, Lv: 1927,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 13, name: "Titan", CT: "Ti", c: 0.523, tSoi: 3287, tChay: 1668, Lf: 440, Lv: 9800,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 14, name: "Inox (thép không gỉ)", CT: "Fe-Cr-Ni", c: 0.5, tSoi: null, tChay: 1400, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Hợp kim"
    },
    {
        STT: 15, name: "Đá muối", CT: "NaCl", c: 0.864, tSoi: 1413, tChay: 801, Lf: 520, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 16, name: "Rượu ethanol", CT: "C₂H₅OH", c: 2.44, tSoi: 78.37, tChay: -114, Lf: 108, Lv: 855,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 17, name: "Amoniac", CT: "NH₃", c: 4.7, tSoi: -33.34, tChay: -77.73, Lf: 332, Lv: 1370,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 18, name: "Acetone", CT: "C₃H₆O", c: 2.15, tSoi: 56, tChay: -95, Lf: 98, Lv: 518,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 19, name: "Lưu huỳnh", CT: "S", c: 0.71, tSoi: 444.6, tChay: 115.2, Lf: 38.1, Lv: 326,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 20, name: "Than đá", CT: "C (coal)", c: 1.3, tSoi: null, tChay: ~3500, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Vô định hình"
    },
    {
        STT: 21, name: "Đá vôi", CT: "CaCO₃", c: 0.82, tSoi: null, tChay: 825, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 22, name: "Xi măng", CT: "CaO·SiO₂·Al₂O₃", c: 0.75, tSoi: null, tChay: 1450, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Vô định hình"
    },
    {
        STT: 23, name: "Nhựa PVC", CT: "[CH₂CHCl]n", c: 1.0, tSoi: null, tChay: null, Lf: null, Lv: null,
        tSoftMin: 75, tSoftMax: 105, loai: "Vô định hình"
    },
    {
        STT: 24, name: "Nhựa PS", CT: "[C₈H₈]n", c: 1.3, tSoi: null, tChay: null, Lf: null, Lv: null,
        tSoftMin: 80, tSoftMax: 100, loai: "Vô định hình"
    },
    {
        STT: 25, name: "Silicone", CT: "(–Si–O–)n", c: 1.5, tSoi: null, tChay: null, Lf: null, Lv: null,
        tSoftMin: -50, tSoftMax: 250, loai: "Vô định hình"
    },
    {
        STT: 26, name: "Thủy ngân", CT: "Hg", c: 0.14, tSoi: 356.7, tChay: -38.8, Lf: 11.4, Lv: 272,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 27, name: "Kali", CT: "K", c: 0.757, tSoi: 759, tChay: 63.5, Lf: 60.8, Lv: 2100,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 28, name: "Natri", CT: "Na", c: 1.228, tSoi: 883, tChay: 97.8, Lf: 113, Lv: 2630,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 29, name: "Magie", CT: "Mg", c: 1.023, tSoi: 1090, tChay: 650, Lf: 368, Lv: 5800,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 30, name: "Canxi", CT: "Ca", c: 0.647, tSoi: 1484, tChay: 842, Lf: 197, Lv: 1530,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 31, name: "Kali nitrat", CT: "KNO₃", c: 1.16, tSoi: null, tChay: 334, Lf: 83.5, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 32, name: "Đường (sucrose)", CT: "C₁₂H₂₂O₁₁", c: 1.25, tSoi: null, tChay: 186, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 33, name: "Băng phiến (naphthalene)", CT: "C₁₀H₈", c: 1.67, tSoi: 218, tChay: 80.2, Lf: 150, Lv: 585,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 34, name: "Bọt biển (polyurethane)", CT: "PU", c: 1.4, tSoi: null, tChay: null, Lf: null, Lv: null,
        tSoftMin: 180, tSoftMax: 250, loai: "Vô định hình"
    },
    {
        STT: 35, name: "Teflon", CT: "PTFE", c: 1.0, tSoi: null, tChay: 327, Lf: null, Lv: null,
        tSoftMin: 260, tSoftMax: 290, loai: "Vô định hình"
    },
    {
        STT: 36, name: "Kem (ice cream)", CT: "~C₆H₁₂O₆ + lipid", c: 2.0, tSoi: null, tChay: -5, Lf: null, Lv: null,
        tSoftMin: -20, tSoftMax: -5, loai: "Vô định hình"
    },
    {
        STT: 37, name: "Không khí", CT: "N₂ + O₂ + CO₂", c: 1.0, tSoi: -194.35, tChay: -210, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Vô định hình"
    },
    {
        STT: 38, name: "Dầu ăn", CT: "Triglyceride", c: 1.9, tSoi: 325, tChay: -8, Lf: null, Lv: null,
        tSoftMin: -10, tSoftMax: 5, loai: "Vô định hình"
    },
    {
        STT: 39, name: "Nước đá khô", CT: "CO₂ rắn", c: 0.85, tSoi: null, tChay: -78.5, Lf: 184, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 40, name: "Đá granite", CT: "Quartz + Feldspar", c: 0.79, tSoi: null, tChay: 1215, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 41, name: "Graphene", CT: "C (1 lớp)", c: 0.7, tSoi: 4000, tChay: 3000, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 42, name: "Thạch cao", CT: "CaSO₄·2H₂O", c: 1.09, tSoi: null, tChay: 150, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 43, name: "Gỗ", CT: "Cellulose + lignin", c: 1.7, tSoi: null, tChay: 300, Lf: null, Lv: null,
        tSoftMin: 150, tSoftMax: 250, loai: "Vô định hình"
    },
    {
        STT: 44, name: "Bông thủy tinh", CT: "Silicate fiber", c: 0.84, tSoi: null, tChay: 700, Lf: null, Lv: null,
        tSoftMin: 600, tSoftMax: 750, loai: "Vô định hình"
    },
    {
        STT: 45, name: "Than hoạt tính", CT: "C (porous)", c: 0.7, tSoi: null, tChay: 3500, Lf: null, Lv: null,
        tSoftMin: 600, tSoftMax: 800, loai: "Vô định hình"
    },
    {
        STT: 46, name: "Giấy", CT: "Cellulose", c: 1.3, tSoi: null, tChay: 233, Lf: null, Lv: null,
        tSoftMin: 200, tSoftMax: 260, loai: "Vô định hình"
    },
    {
        STT: 47, name: "Đá cẩm thạch", CT: "CaCO₃", c: 0.88, tSoi: null, tChay: 825, Lf: null, Lv: null,
        tSoftMin: null, tSoftMax: null, loai: "Kết tinh"
    },
    {
        STT: 48, name: "Bọt xốp EPS", CT: "Polystyrene giãn nở", c: 1.3, tSoi: null, tChay: 240, Lf: null, Lv: null,
        tSoftMin: 80, tSoftMax: 100, loai: "Vô định hình"
    },
    {
        STT: 49, name: "Thép", CT: "Fe + C", c: 0.49, tSoi: null, tChay: 1440, Lf: 270, Lv: 6300,
        tSoftMin: null, tSoftMax: null, loai: "Hợp kim"
    },
    {
        STT: 50, name: "Đồng thau", CT: "Cu + Zn", c: 0.39, tSoi: null, tChay: 920, Lf: 200, Lv: 5000,
        tSoftMin: null, tSoftMax: null, loai: "Hợp kim"
    }

];



// ====== BIẾN & PHẦN TỬ DOM ======
let NTCurrent = null;

const searchBox = document.getElementById("searchBox");
const suggestions = document.getElementById("suggestionCards");
const infoCard = document.getElementById("ntInfoCard");
const selectedCard = document.getElementById("selectedCard");
const selectedInfo = document.getElementById("selectedInfo");
const crystalName = document.getElementById("crystalName");
const crystalPhase = document.getElementById("crystalPhase");

// ====== RENDER ======
function renderSelected(nt) {
    if (!nt) { selectedCard.style.display = "none"; return; }
    selectedCard.style.display = "block";

    // Info rows
    selectedInfo.innerHTML = `
    <div class="row"><div class="key">Công thức</div><div class="val">${nt.CT}</div></div>
    <div class="row"><div class="key">Loại</div><div class="val">${nt.loai}</div></div>
    <div class="row"><div class="key">c (J/g·°C)</div><div class="val">${nt.c ?? "—"}</div></div>
    <div class="row"><div class="key">t<sub>chảy</sub> (°C)</div><div class="val">${nt.tChay ?? "—"}</div></div>
    <div class="row"><div class="key">t<sub>sôi</sub> (°C)</div><div class="val">${nt.tSoi ?? "—"}</div></div>
    <div class="row"><div class="key">L<sub>f</sub> (J/g)</div><div class="val">${nt.Lf ?? "—"}</div></div>
    <div class="row"><div class="key">L<sub>v</sub> (J/g)</div><div class="val">${nt.Lv ?? "—"}</div></div>
    ${nt.loai === "Vô định hình" ? `<div class="tag">Vùng mềm hóa: ${nt.tSoftMin}–${nt.tSoftMax} °C</div>` : ``}
  `;

    crystalName.textContent = nt.name;
    // phase text sẽ được exp.js cập nhật sau khi mô phỏng
}

// ====== GỢI Ý TÌM KIẾM ======
function buildSuggestionItem(nt) {
    const div = document.createElement("div");
    div.className = "suggestion-card";
    div.textContent = nt.name;
    div.onclick = () => {
        searchBox.value = nt.name;
        suggestions.innerHTML = "";

        NTCurrent = { ...nt };
        localStorage.setItem("NTCurrent", JSON.stringify(NTCurrent));
        renderSelected(NTCurrent);

        // Tự mở card bên phải (nếu đang ẩn)
        const panel = document.getElementById("selectedCard");
        if (panel && (panel.style.display === "" || panel.style.display === "none")) {
            panel.style.display = "block";
        }
    };
    return div;
}

searchBox?.addEventListener("input", () => {
    const term = searchBox.value.trim().toLowerCase();
    suggestions.innerHTML = "";
    if (!term) return;

    NTList
        .filter(nt => nt.name.toLowerCase().includes(term))
        .forEach(nt => suggestions.appendChild(buildSuggestionItem(nt)));
});

// ====== LOAD SAVED ======
window.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("NTCurrent");
    if (saved) {
        NTCurrent = JSON.parse(saved);
        renderSelected(NTCurrent);
        const sb = document.getElementById("searchBox");
        if (sb) sb.value = NTCurrent.name;
    }
});
