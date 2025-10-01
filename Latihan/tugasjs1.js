// Objek Mahasiswa
class Mahasiswa {
    constructor(nim, nama, tugas, uts, uas, status = true) {
        this.nim = nim;
        this.nama = nama;
        this.tugas = tugas;
        this.uts = uts;
        this.uas = uas;
        this.status = status;
    }

    // Menampilkan data 
    show() {
        console.log(`${this.nim} - ${this.nama}, Nilai: Tugas=${this.tugas}, UTS=${this.uts}, UAS=${this.uas}, Status=${this.status ? "Aktif" : "Tidak"}`);
    }

    // Update data
    update(dataBaru) {
        Object.assign(this, dataBaru);
    }

    // Total
    totalNilai() {
        return this.tugas + this.uts + this.uas;
    }

    // Kategori nilai
    kategoriNilai() {
        let total = this.totalNilai() / 3;
        if (total >= 80) return "A";
        if (total >= 70) return "B";
        if (total >= 60) return "C";
        if (total >= 50) return "D";
        return "E";
    }

    // IPS
    IPS() {
        return this.totalNilai() / 3;
    }
}

// Array ListMahasiswa
class ListMahasiswa {
    constructor() {
        this.data = [];
    }

    add(mhs) {
        this.data.push(mhs);
    }

    deleteById(nim) {
        this.data = this.data.filter(m => m.nim !== nim);
    }

    clear() {
        this.data = [];
    }

    jumlahMahasiswa() {
        return this.data.length;
    }

    sortByNIM() {
        this.data.sort((a, b) => a.nim.localeCompare(b.nim));
    }

    sortByStatus() {
        this.data.sort((a, b) => b.status - a.status);
    }

    jumlahAktifTidak() {
        let aktif = this.data.filter(m => m.status).length;
        let tidak = this.data.length - aktif;
        return { aktif, tidak };
    }

    clearArray() {
        this.data = [];
    }

    show() {
        if (this.data.length > 0){
            this.data.forEach(m => m.show());
        }else{
            console.log("data kosong!"); 
        }
    }
}

let list = new ListMahasiswa();
// add mhs
list.add(new Mahasiswa("001", "Andi", 80, 75, 90, true));
list.add(new Mahasiswa("002", "Budi", 60, 55, 70, false));
list.add(new Mahasiswa("003", "Cici", 90, 85, 95, true));

// show
console.log("=== Data Mahasiswa ===");
list.show();

// jumlah mhs
console.log("Jumlah mahasiswa:", list.jumlahMahasiswa());

// jumlah aktif tidak
console.log("Jumlah aktif/tidak:", list.jumlahAktifTidak());

// short by nim
console.log("Sort by NIM:");
list.sortByNIM();
list.show();

// short by status
console.log("Sort by Status:");
list.sortByStatus();
list.show();

// update
console.log("Update data Budi:");
let budi = list.data.find(m => m.nim === "002");
budi.update({ tugas: 75, uts: 70, uas: 80, status: true });
list.show();

// IPS, nilai total, kategori nilai
console.log(`IPS Andi: ${list.data[0].IPS()}, Total Nilai: ${list.data[0].totalNilai()}, Kategoori ${list.data[0].kategoriNilai()}`)

// clear array
list.clearArray();
list.show();
list.add(new Mahasiswa("003", "Cici", 90, 85, 95, true));
list.show();

// delete mhs by id
list.deleteById("003");
list.show();


