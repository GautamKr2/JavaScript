let head = document.querySelector("h2");
console.log(head.innerText);
head.innerText = head.innerText + " from Apna College students";
console.log(head.innerText);


let box = document.querySelectorAll(".box");
box[0].innerText = /*box[0].innerText + */" Name";
box[1].innerText = /*box[1].innerText + */" Roll no";
box[2].innerText = /*box[2].innerText + */" CGPA";


let btn = document.createElement("button");
btn.innerText = "click me !";
btn.style.backgroundColor = "red";
btn.style.color = "white";
btn.setAttribute("id","btn");
// For insert
let body = document.querySelector("body");
body.prepend(btn);

let para = document.querySelector("p");
para.classList.add("content")


let b = document.querySelector("#d");
b.onmouseover = () => {
    let a = 5;
    let b = 8;
    console.log(`${a} + ${b} = ${a+b}`);
}


let body1 = document.querySelector("body");
let modeBtn = document.querySelector("#mode");
let mode = "light";

let changeMode = () => {
    if(mode === "light"){
        mode = "dark";
        body1.classList.add("dark");
        body1.classList.remove("light");
    }
    else{
        mode = "light";
        body1.classList.add("light");
        body1.classList.remove("dark");
    }
}
modeBtn.addEventListener("click", changeMode);