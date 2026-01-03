/*let str = 'Java Script';
let l = str.length;
console.log("Length of string is ", l);
console.log(str[3]);
console.log(str[4]);
console.log(str[5]);

let specialStr = `This is a template literals.`;
console.log(specialStr);
console.log(typeof(specialStr));

let obj = {
    item : "Pen",
    price : 10,
};
console.log("The cost of", obj.item, "is ₹", obj.price, ".");
let output = `The cost of ${obj.item} is ₹ ${obj.price}.`;
console.log(output);*/


/*let str = "Java_Script";
console.log(str);
let newStr1 = str.toUpperCase();
console.log(newStr1);
let newStr2 = str.toLowerCase();
console.log(newStr2);

let slice = str.slice(3, 8);
console.log(slice);
let x = "I am learning ";
let merged = x.concat(str);
console.log(merged);
let newStr3 = merged.replace('Java_Script', 'Python');
console.log(newStr3);
let ch = newStr3.charAt(14);
console.log(ch);*/


/*let fullName = prompt("Enter your full name : ");
console.log("Your full name is ",fullName);
let y = fullName.toLowerCase();
let l = fullName.length;
let username = "@" + y.concat(l);
console.log(username);*/


// let prices = [250, 645, 300, 900, 50];
// console.log(prices);
// for(let p of prices){
//     p = p - (p*0.1);
// }
// console.log(prices);
// for(let p=0; p<prices.length; p++){
//     prices[p] -= prices[p]*0.1;
// }
// console.log(prices);



/*let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
console.log(companies);
companies.shift();
console.log(companies);
companies.splice(1,1,"Ola");
console.log(companies);
companies.push("Amazon");
console.log(companies);*/



// Functions
/*function myfunc(){
    console.log("Hello!");
    console.log("How are you?");
}
function sum(x, y){
    console.log(x + y);
}
function mul(x, y){
    m = x * y;
    return m;
}
const arrowMul = (x, y) => {
    console.log(x * y);
}
myfunc();
sum(8, 3);
mul(4, 2);
let val = mul(4, 2);
console.log(val);
console.log(arrowMul);
arrowMul(3, 4);*/


/*function NoVowel(str){
    let count=0;
    for(let i=0; i<str.length; i++){
        if(str[i]=='a' || str[i]=='e' || str[i]=='i' || str[i]=='o' || str[i]=='u'){
            count++;
        }
    }
    return count;
}
let c = NoVowel("rajgirzoosafari");
console.log(c);

let countVowel = (str) => {
    let count = 0;
    for(let char of str){
        if(char=='a'||char=='e'||char=='i'||char=='o'||char=='u'){
            count++;
        }
    }
    return count;
}
let v = NoVowel("rajgirzoosafari");
console.log(v);*/



let num = [2, 3, 1, 5];
num.forEach((val) => {
    console.log("Square of", (val), "is", (val*val));
})