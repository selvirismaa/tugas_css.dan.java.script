function ambilAngka() {
    let num1 = Number(document.getElementById("angka1").value);
    let num2 = Number(document.getElementById("angka2").value);

    if (isNaN(num1) || isNaN(num2)) {
        return null;
    }
    return { num1, num2 };
}

function tambah() {
    let angka = ambilAngka();
    if (!angka) {
        tampilkanError();
        return;
    }
    let hasil = angka.num1 + angka.num2;
    tampilkanHasil(hasil);
}

function kurang() {
    let angka = ambilAngka();
    if (!angka) {
        tampilkanError();
        return;
    }
    let hasil = angka.num1 - angka.num2;
    tampilkanHasil(hasil);
}

function kali() {
    let angka = ambilAngka();
    if (!angka) {
        tampilkanError();
        return;
    }
    let hasil = angka.num1 * angka.num2;
    tampilkanHasil(hasil);
}

function bagi() {
    let angka = ambilAngka();
    if (!angka) {
        tampilkanError();
        return;
    }
    if (angka.num2 === 0) {
        document.getElementById("hasilKalkulasi").textContent =
            "Error: Tidak bisa dibagi dengan 0";
        return;
    }
    let hasil = angka.num1 / angka.num2;
    tampilkanHasil(hasil);
}

function tampilkanHasil(hasil) {
    document.getElementById("hasilKalkulasi").textContent =
        "Hasil: " + hasil;
}

function tampilkanError() {
    document.getElementById("hasilKalkulasi").textContent =
        "Error: Masukkan angka yang valid";
}