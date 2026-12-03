class Manusia {
  constructor(nama, umur, pekerjaan) {
    this.nama      = nama;
    this.umur      = umur;
    this.pekerjaan = pekerjaan;
  }

  tampilData() {
    console.log("Nama      : " + this.nama);
    console.log("Umur      : " + this.umur + " tahun");
    console.log("Pekerjaan : " + this.pekerjaan);
    console.log("----------------------------");
  }
}

const manusia1 = new Manusia("Budi", 25, "Programmer");
const manusia2 = new Manusia("Sari", 30, "Dokter");

manusia1.tampilData();
manusia2.tampilData();
