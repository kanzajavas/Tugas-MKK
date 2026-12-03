class persegiPanjang {
    constructor(panjang, lebar ) {
        this.panjang = panjang;
        this.lebar = lebar;
    }
    luas() {
        return this.panjang * this.lebar;
    }
    keliling() {
        return 2 * (this.panjang + this.lebar);
    }
}
const bentuk = new persegiPanjang(7, 4);
console.log(`Luasnya adalah ${bentuk.luas()}`);
console.log(`Kelilingnya adalah ${bentuk.keliling()}`);


