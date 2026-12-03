class Car {
    constructor(brand, fuel, speed) {
        this.brand = brand;
        this._fuel = fuel;
        this._speed = speed;
    }

    get fuel() {
        return this._fuel;
    }

    set fuel(value) {
        if (value < 0) {
            console.log("Bensin tidak cukup");
        } else if (value > 100) {
            console.log("Kepenuhan");
        } else {
            this._fuel = value;
        }
    }

    get speed() {
        return this._speed;
    }

    set speed(value) {
        if (value < 0) {
            console.log("Kecepatan tidak valid");
        } else {
            this._speed = value;
        }
    }

    drive(distance, speed = this._speed) {
        if (this._fuel >= distance) {
            this.fuel -= distance;
            this.speed = speed;
            console.log(`${this.brand} berjalan sejauh ${distance} km dengan kecepatan ${this.speed} km/jam`);
        } else {
            console.log("Bensin tidak cukup");
        }
    }

    refuel(amount) {
        if (this._fuel + amount <= 100) {
            this.fuel += amount;
        } else {
            console.log("Kepenuhan");
        }
    }
}

const mobil = new Car("Toyota", 50, 80);

mobil.drive(10);
mobil.refuel(20);

console.log(`Sisa bahan bakar: ${mobil.fuel}`);
console.log(`Kecepatan: ${mobil.speed}`);