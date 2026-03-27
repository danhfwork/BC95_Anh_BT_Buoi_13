// Bài tập 1
const uuTien = {
    khuVuc: { 'A': 2, 'B': 1, 'C': 0.5, 'X': 0 },
    doiTuong: { '1': 2.5, '2': 1.5, '3': 1, '0': 0 }
};

// Hàm tính toán
const tinhDiem = (diemChuan, diemThi, khuVuc, doiTuong) => {
    if (diemThi.includes(0)) {
        return { isPassed: false, totalScore: 0, reason: 'Rớt, do bị điểm liệt' };
    }

    const tongDiemMonThi = diemThi.reduce((a, b) => a + b, 0);
    const tongDiemUuTien = uuTien.khuVuc[khuVuc] + uuTien.doiTuong[doiTuong];
    const tongDiem = tongDiemMonThi + tongDiemUuTien;

    if (tongDiem >= diemChuan) {
        return { isPassed: true, totalScore: tongDiem, reason: 'Đậu' };
    } else {
        return { isPassed: false, totalScore: tongDiem, reason: 'Rớt, bạn không đủ điểm chuẩn' };
    }
}

// DOM
document.getElementById("form-bt1").addEventListener("submit", function (event) {
    event.preventDefault();
    const diemChuan = parseFloat(document.getElementById("diemChuan").value);
    const diemThi = [
        parseFloat(document.getElementById("diemMon1").value),
        parseFloat(document.getElementById("diemMon2").value),
        parseFloat(document.getElementById("diemMon3").value)
    ];
    const khuVuc = document.getElementById("khuVuc").value;
    const doiTuong = document.getElementById("doiTuong").value;

    // Gọi hàm tính toán
    const result = tinhDiem(diemChuan, diemThi, khuVuc, doiTuong);

    // Hiển thị kết quả
    const resultInform1 = document.getElementById("inform1");
    
    if (result.isPassed) {
        resultInform1.textContent = `✅ CHÚC MỪNG BẠN ĐÃ ĐẬU! Điểm của bạn là: ${result.totalScore}`;
    } else {
        resultInform1.textContent = `❌ RẤT TIẾC BẠN ĐÃ RỚT! Điểm của bạn là: ${result.totalScore}`;
    }

});

// Bài tập 2
const ELECTRICITY_PRICE = [
    { limit: 50,  price: 500  },
    { limit: 50,  price: 650  },
    { limit: 100, price: 850  },
    { limit: 150, price: 1100 },
    { limit: Infinity, price: 1300 }
];

const calculateBill = (kw) => {
    let remainingKw = kw;
    let totalAmount = 0;

    for (let i = 0; i < ELECTRICITY_PRICE.length; i++) {
        if (remainingKw <= 0) break;

        const step = ELECTRICITY_PRICE[i];
        const consumed = Math.min(remainingKw, step.limit);
        totalAmount += consumed * step.price;
        remainingKw -= consumed;
    }
    return totalAmount;
};

// DOM
document.getElementById("form-bt2").addEventListener("submit", function (event) {
    event.preventDefault();
    const khachHang = document.getElementById("name").value;
    const kw = parseFloat(document.getElementById("kw").value);
    const totalAmount = calculateBill(kw);
    const resultInform2 = document.getElementById("inform2");
    resultInform2.textContent = `Khách hàng ${khachHang} phải trả số tiền điện là: ${totalAmount.toLocaleString()} VND`;
});

// Bài Tập 3

const TAX_TABLE = [
    { threshold: 0, rate: 0.05 },
    { threshold: 60, rate: 0.10 },
    { threshold: 120, rate: 0.15 },
    { threshold: 210, rate: 0.20 },
    { threshold: 384, rate: 0.25 },
    { threshold: 624,  rate: 0.30 },
    { threshold: 960,   rate: 0.35 }
];

const calculateTax = (name, income, people) => {
    const thuNhapChiuThue = income - 4 - (people * 1.6);
    let tax = 0;
    for (let i = TAX_TABLE.length - 1; i >= 0; i--) {
        if (thuNhapChiuThue > TAX_TABLE[i].threshold) {
            tax = thuNhapChiuThue * TAX_TABLE[i].rate;
        break; 
        }
    }
    return tax;
}

// DOM
document.getElementById("form-bt3").addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name3").value;
    const income = parseFloat(document.getElementById("income").value);
    const people = parseInt(document.getElementById("people").value);
    const tax = calculateTax(name, income, people);
    const resultInform3 = document.getElementById("inform3");
    resultInform3.textContent = `Anh/Chị ${name} phải nộp số thuế là: ${tax.toLocaleString()} triệu đồng`;
});

// Bài Tập 4

const toggleConnectInput = () => {
    const type = document.getElementById("loaiKH").value;
    const connectGroup = document.getElementById("connection");
    
    if (type === "DN") {
        connectGroup.classList.remove("hidden");
    } else {
        connectGroup.classList.add("hidden");
        document.getElementById("connections").value = "";
    }
};

const calculateCapBill = (name, type, connections, channel) => {
    total = 0;
    if (type === "ND") {
        total = 4.5 +20.5 + (connections*7.5);
    } else {
        let fixFeeConnections = 75;
        if (connections > 10) {
            fixFeeConnections += (connections - 10) * 5;
            total = 15 + fixFeeConnections + (channel * 50);
        }
    }
    return total;
}

// DOM
document.getElementById("form-bt4").addEventListener("submit", function (event) {
    event.preventDefault();
    const code = document.getElementById("maKH").value;
    const type = document.getElementById("loaiKH").value;
    const connections = parseInt(document.getElementById("soKN").value);
    const channel = parseInt(document.getElementById("soKenh").value);
    const total = calculateCapBill(code, type, connections, channel);
    const resultInform4 = document.getElementById("inform4");
    resultInform4.textContent = `Khách hàng có Mã KH là: ${code} phải trả số tiền cáp là: ${total.toLocaleString()} USD`;
});
