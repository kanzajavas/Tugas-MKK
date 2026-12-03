class Persegi {
  constructor(sisi) {
    this.sisi = sisi;
  }

  info() {
    return "Persegi - Sisi: " + this.sisi + ", Luas: " + (this.sisi * this.sisi);
  }
}

class Lingkaran {
  constructor(jariJari) {
    this.jariJari = jariJari;
  }

  info() {
    return "Lingkaran - Jari-jari: " + this.jariJari + ", Luas: " + (Math.PI * this.jariJari * this.jariJari).toFixed(2);
  }
}

class SegitigaSiku {
  constructor(alas, tinggi) {
    this.alas   = alas;
    this.tinggi = tinggi;
  }

  info() {
    return "SegitigaSiku - Alas: " + this.alas + ", Tinggi: " + this.tinggi + ", Luas: " + (0.5 * this.alas * this.tinggi);
  }
}

class Trapesium {
  constructor(a, b, tinggi, kaki1, kaki2) {
    this.a      = a;
    this.b      = b;
    this.tinggi = tinggi;
    this.kaki1  = kaki1;
    this.kaki2  = kaki2;
  }

  info() {
    return "Trapesium - Alas a: " + this.a + ", Alas b: " + this.b + ", Tinggi: " + this.tinggi + ", Luas: " + (0.5 * (this.a + this.b) * this.tinggi);
  }
}

const daftarBangun = [
  new Persegi(5),
  new Lingkaran(7),
  new SegitigaSiku(4, 6),
  new Trapesium(8, 5, 4, 3, 3),
];

for (const bangun of daftarBangun) {
  console.log(bangun.info());
}
