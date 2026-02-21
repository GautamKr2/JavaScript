const URL = "https://catfact.ninja/fact";
const factPara = document.getElementById("fact");
const btn = document.getElementById("btn");

// This is using async await method
// const getFacts = async () => {
//     factPara.innerText = "getting data ..."
//     const resp = await fetch(URL);
//     const data = await resp.json();
//     factPara.innerText = data.fact;
// }

function getFacts() {
  factPara.innerText = "getting data ...";
  fetch(URL)
    .then((resp) => {
      return resp.json();
    })
    .then((data) => {
      factPara.innerText = data.fact;
    });
}

btn.addEventListener("click", getFacts);
