/*let DATA = "Secret Information";

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    viewData() {
        console.log("Data =", DATA);
    }
}

let user1 = new User("ABC", "abc@gmail.com");
console.log(user1);
console.log(user1.name);
user1.viewData();

class Admin extends User {
    constructor(name, email) {
        super(name, email);
    }
    editData() {
        DATA = "some new Data";
    }
}
let a1 = new Admin("Admin", "admin1@email.com");
console.log(a1);
console.log(a1.email)
a1.editData();
console.log(DATA);*/



// Error handling
var a = 4;
var b = 5;
console.log("a =", a);
console.log("b =", b);
console.log("a + b =", a+b);
console.log("a + b =", a+b);
try {
    console.log("a + b =", a/0);
}
catch(err) {
    console.log(err);
}
console.log("a + b =", a+b);
console.log("a + b =", a+b);
console.log("a + b =", a+b);
console.log("a + b =", a+b);