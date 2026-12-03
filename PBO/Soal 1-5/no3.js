// membuat class
class mahasiswa {
    constructor (nama, nim, jurusan) {
        this.nama = nama;
        this.nim = nim;
        this.jurusan = jurusan;
    }

    showDetails() {
          // console.log(`Firstname: $(this.firstName)`);
        // console.log(`Lastname: $(this.lastName}`);
         // console.log(`Age: ${this.age}`);
        console.log(`Nama saya ${this.nama}, nim saya ${this.nim} dan jurusan saya ${this.jurusan}`);
    }
}

const mahasiswa1 = new mahasiswa('Robert', '1', 'Komunis');
const mahasiswa2 = new mahasiswa('Hidayat', '2', 'Pertanian');
mahasiswa1.showDetails();
mahasiswa2.showDetails();
// console.log(mahasiswa1);
