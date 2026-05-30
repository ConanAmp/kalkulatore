let layar = document.getElementById("layar");
let hasil = "";

// Menambah angka
function tambahAngka(angka) {
    hasil += angka;
    layar.value = hasil;
}

// Menambah operator
function tambahOperator(operator) {
    hasil += operator;
    layar.value = hasil;
}

// Menghitung hasil
function hitung() {
    try {
        // eval() menghitung string math
        let total = eval(hasil);
        layar.value = total;
        hasil = total.toString();
    } catch (error) {
        layar.value = "Error";
        hasil = "";
    }
}

// Hapus semua
function hapus() {
    hasil = "";
    layar.value = "";
}