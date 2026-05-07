
const products1 = [];

const xhr = new XMLHttpRequest();
xhr.addEventListener("load", (e) => {
    products1.push(JSON.parse(xhr.responseText));
});
xhr.open("GET", "https://supersimplebackend.dev/products", true);
xhr.send(null);
console.log(products1);