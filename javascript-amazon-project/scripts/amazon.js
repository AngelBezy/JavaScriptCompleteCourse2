
// Sample html element representing 1 product div
let productsHtml = "";
productsData.forEach((product) => {
    productsHtml += `
    <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}" alt="">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png" alt="">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <label>
              <select>
                <option selected value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </label>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png" alt="">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-name="${product.name}">
            Add to Cart
          </button>
        </div>
    `;
});

document.querySelector(".js-products-grid").innerHTML = productsHtml;

document.querySelectorAll(".js-add-to-cartItems").forEach((button) => {
    button.addEventListener("click", () => {
        const productId = button.dataset.productId;

        // Look for matching cartItems items for accumulation
        let matchingItem;
        cartItems.forEach((item) => {
            if (productId === item.productId){
                matchingItem = item;
        }
        });
        if (matchingItem) {
            matchingItem.quantity += 1;
        }
        else {
            cartItems.push({
                    productId: productId,
                    quantity: 1
            });
        }
        let cartQuantity = 0;
        cartItems.forEach(() => {
            cartQuantity += 1
        });
        console.log(cartQuantity);
        document.querySelector(".js-cartItems-quantity").innerHTML = cartQuantity
    });
});


