var nama1 = "John";
let nama2 = "Doe";
const nama3 = "Smith";

console.log(nama1);
console.log(nama2);
console.log(nama3);

{
    let nama2 = "Jane";
    console.log(nama2);
}
console.log(nama2);

{
    var nama1 = "Alice";
    console.log(nama1);
}
console.log(nama1);

nama1 = "Budi";
console.log(nama1);

// String
let str = "string mas";
console.log(str);
// Number
let numb = 999;
console.log(numb);
console.log(typeof numb);
// Boolean
let bool = true; // false
console.log(bool);

let undef;
console.log(undef);

{
    let undef = "defined";
    console.log(undef);
}
console.log(undef);

let namaDepan = "Abu";
let namaBelakang = "Bakar";
let umur = 20;
let num = 2;

let biodata = "Nama saya " + namaDepan + " " + namaBelakang + ", umur saya " + umur + " tahun.";
console.log(biodata);
console.log(typeof biodata);
let biodata2 = `${namaDepan} ${namaBelakang} berumur ${umur}`;
console.log(biodata2);
console.log(typeof biodata2);

let  num1 = 10;
let  num2 = 20; 

let  hasil = "hasilnya adalah: " + num1 + num2; // bukan kek gini
console.log(hasil);
console.log(typeof hasil);

let hasil1 = `hasil: ${num1 + num2}`;
console.log(hasil1);
console.log(typeof hasil1);

let datastring1 = "ahmad";
let datastring2 = "kasim";
let datastring = datastring1.concat(" ",datastring2)
console.log(datastring1);
console.log(datastring2);
console.log(datastring);
console.log(datastring1 + " " + datastring2);

console.log(datastring.replace("kasim","yani"));
datastring = datastring.replace("kasim","yani");// datastring let diubah isinya ga perlu deklarasi let lagi
console.log(datastring);

console.log(datastring.toUpperCase());
console.log(datastring.toLowerCase());

console.log(hasil);
console.log(typeof(hasil));

console.log(parseInt(hasil1));

let angka = "100";
console.log(typeof(angka));
angka = parseInt(angka);
console.log(angka + " adalah " +typeof(angka));

let float = "9.9";
console.log(typeof(float));
float = parseInt(float);
console.log(float + " adalah " + typeof(float));
float = "9.9";
float = parseFloat(float);
console.log(float + " adalah " + typeof(float));

let hargaBrg = "100000";
let pajak = parseInt(hargaBrg) * 0.12;
console.log("harga sepatuku: " + " " + hargaBrg + " dengan pajak: " + pajak + " jadi totalnya: " + (parseInt(hargaBrg)+pajak));

let dataBool = false;
console.log(dataBool);
dataBool = true;
console.log(dataBool);

console.log(3==3);
console.log(3<5);
console.log(3>6);
console.log(3=="3");
console.log(3==="3");
console.log(3<=3);
console.log(3<="3");
//console.log(3<=="3"); kaga bisa ngaff
