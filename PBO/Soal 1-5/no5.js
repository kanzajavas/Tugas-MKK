// membuat class
class mobil {
    constructor (merek, tahun, warna) {
        this.merek = merek;
        this.tahun = tahun;
        this.warna = warna;
    }

    showDetails() {
          // console.log(`merek: $(this.merek)`);
        // console.log(`tahun: $(this.tahun}`);
         // console.log(`warna: ${this.warna}`);
        console.log(`
            Brand: ${this.merek} 
            Released: ${this.tahun} 
            Warna: ${this.warna}`);
    }
}

const mobil1 = new mobil('Tesla Roadster', '2026', 'White');
const mobil2 = new mobil('Porche 911', '2026', 'Blue');
mobil1.showDetails();
mobil2.showDetails();
// console.log(mobil1);
