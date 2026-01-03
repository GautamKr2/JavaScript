// const student = {
//     fullName: "Gautam Kumar",
//     marks: 6.65,
//     printMarks: function () {
//         console.log("Marks = ",this.marks);
//     }
// };


// const employee = {
//     calcTax () {
//         console.log("Tax rate is 10%.");
//     }
// };
// const raju = {
//     salary: 13000,
// }


// class ToyotaCar {
//     start() {
//         console.log("Start");
//     }
//     stop() {
//         console.log("Stop");
//     }
//     setBrand (brand) {
//         this.brand = brand;
//     }
// }
// let fortuner = new ToyotaCar();
// fortuner.setBrand("fortuner");
// let lexus = new ToyotaCar();
// lexus.setBrand("lexus");


/* class ToyotaCar {
    constructor (brand, mileage) {
        console.log("Creating new object !");
        this.brand = brand;
        this.mileage = mileage;
    }
    start() {
        console.log("Start");
    }
    stop() {
        console.log("Stop");
    }
}
let fortuner = new ToyotaCar("fortuner", 10);
console.log(fortuner);
console.log(fortuner.brand);
let lexus = new ToyotaCar("lexus", 12);
console.log(lexus);
console.log(lexus.mileage); */



/*class parent {
    hello () {
        console.log("Hello !");
    }
}
class child extends parent {}

let Object = new child();*/
//console.log(Object.hello());

/*class Person {
    constructor () {
        this.species = "Homo-Sapiens";
    }
    eat() {
        console.log("Eat");
    }
    sleep() {
        console.log("Sleep");
    }
    work() {
        console.log("Do nothing");
    }
}
class Engineer extends Person {
    work() {
        console.log("Discover somethimg new");
    }
}
let E1 = new Engineer();
console.log(E1.species);
console.log(E1.sleep());
console.log(E1.work());
class Doctor extends Person {
    work() {
        console.log("Treat patient");
    }
}
let D1 = new Doctor();
console.log(D1.species);
console.log(D1.eat());
console.log(D1.work());*/



/*class Person {
    constructor (name) {
        console.log("g2");
        this.species = "Homo-Sapiens";
        this.name = name;
    }
    eat() {
        console.log("Eat");
    }
}
class Engineer extends Person {
    constructor(name) {
        console.log("g1");
        super(name);
        console.log("g3");
        this.grdt = "BTech";
    }
    work() {
        // super.eat();
        console.log("Solve Problems");
        super.eat();
    }
}
let E2 = new Engineer("Gautam");*/



class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    viewData() {
        console.log("Data print");
    }
}
let S1 = new User("ABC", "hsdh42@gnk.in");
console.log(S1);
console.log(S1.viewData());