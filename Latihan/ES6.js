const mhs = {
    nama: "Afrizal",
    nim: "A11.20223.15319",
    umur: 20,
    status: true
}

console.log(mhs);
console.log(mhs.nama);

const {nama, nim, umur} = mhs;
console.log(nama);
console.log(nim);
console.log(nama + ": " + nim);
console.log(umur);

const matkul = [
    {
        nama: "Pemrograman Web",
        matkulId: 4111,
        sks: 3,
        semester: 5,
        nilai: "A",
    }
    ,{
        nama: "Pemrograman Mobile",
        matkulId: 4112,
        sks: 3,
        semester: 5,
        nilai: "A",
    }

]
console.log(matkul);
console.log(matkul[0].nama);
console.log(matkul[1].nama);

console.log("Matkul 1: " + matkul[0].nama + ", Matkul 2: " + matkul[1].nama);

console.log(`matkul 1 namanya ${matkul[0].nama} dengan bernilai ${matkul[0].sks} sks`);

const hobi = ["Membaca", "Menulis", "Coding", "mancing"];
console.log(hobi);

const newhoby = [...hobi, "Berenang", "Ngegame"];
console.log(newhoby);

const hobibarulagi = [ ...hobi, newhoby, "Tidur"];
console.log(hobibarulagi);

const jumlah = (a, b, c) => a + b + c;
console.log(`a + b + c = ${jumlah(1, 2, 3)}`);

const statusmhs = mhs.status ? "Aktif" : "Tidak Aktif";
console.log(`Status Mahasiswa: ${statusmhs}`);
console.log(`Status Mahasiswa: ${statusmhs}`);
const statusmatkul = matkul.nilai || "Bagus";
console.log(`Status Matkul: ${statusmatkul}`);

const namaMatkul = matkul.map((m) => m.nama);
console.log(namaMatkul);
const listMhs = [
    { nim: "15240",nama: "abu", umur: 20, status: true},
    { nim: "15241",nama: "budi", umur: 21, status: true},
    { nim: "15242",nama: "cici", umur: 22, status: false},
    { nim: "15243",nama: "dodi", umur: 23, status: true},
    { nim: "15244",nama: "erik", umur: 24, status: false},
]

const mhsValid = listMhs.filter((m) => m.status);
console.log(mhsValid);

const totalSks = matkul.reduce((total, m) => total + m.sks, 0);
console.log(`Total SKS: ${totalSks}`);