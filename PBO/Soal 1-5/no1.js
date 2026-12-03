// membuat class
class Person {
    constructor (firstName, lastName, age) {
        this.firstName = firstName;
        this.LastName = lastName;
        this.age = age;
    }

    showDetails() {
          // console.log(`Firstname: $(this.firstName)`);
        // console.log(`Lastname: $(this.lastName}`);
         // console.log(`Age: ${this.age}`);
        console.log(`Nama saya ${this.firstName} ${this.lastName} dan umur saya ${this.age} tahun`);
    }
}

const person1 = new Person('Lamira', 'Zahirah', 4);
const person2 = new Person('Silmi', 'Faris', 31);
person1.showDetails();
person2.showDetails();
// console.log(person1);
