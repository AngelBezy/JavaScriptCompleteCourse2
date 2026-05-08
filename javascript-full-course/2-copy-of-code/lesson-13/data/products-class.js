/*
function loadProducts() {
    const products1 = [];

    const xhr = new XMLHttpRequest();
    xhr.addEventListener("load", (e) => {
        products1.push(JSON.parse(xhr.responseText));
    });
    xhr.open("GET", "https://supersimplebackend.dev/products", true);
    xhr.send(null);
    return products1
}

function addProduct() {
    console.log(product1);
}

new Promise((resolve) => {
    loadProducts(() => {
        resolve();
    });
}).then(() => {
    addProduct();
});

 */

function loadProductsFech(){
    fetch("https://supersimplebackend.dev/products").then((response) => {
        return response.json();
    }).then((productsData) => {
        console.log(productsData);
    })
}
loadProductsFech();

async function loadFunction(){
    await loadProductsFech();
    await new Promise(resolve => (resolve) => {
        resolve(products);
    }).then(() => {
        loadProductsFech(product);
        console.log(products);
    });
}
loadFunction();
/*
loadProducts(() => {
    addProduct();
});
*/
