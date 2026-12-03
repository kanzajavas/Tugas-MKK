class Produk {
  #namaProduk;
  #harga;

  constructor(namaProduk, harga) {
    this.#namaProduk = namaProduk;
    this.#harga = harga;
  }

  set namaProduk(nama) {
    this.#namaProduk = nama;
  }

  get namaProduk() {
    return this.#namaProduk;
  }

  set harga(harga) {
    this.#harga = harga;
  }

  get harga() {
    return this.#harga;
  }
}

const produk = new Produk("Buku Tulis", 5000);

console.log("Nama Produk : " + produk.namaProduk);
console.log("Harga       : " + produk.harga);
