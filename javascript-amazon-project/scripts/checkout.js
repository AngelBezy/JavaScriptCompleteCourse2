import {cartItems, removeFromCart} from '../data/cart.js';
import {productsData} from '../data/products.js';
import {formatCurrency} from './utils/money';
import {deliveryOptions} from "./deliveryOptions";

let cartSummaryHTML = '';

cartItems.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;

    productsData.forEach((product) => {
        if (product.id === productId) {
            matchingProduct = product;
        }
    });
    let deliveryOption;

    const deliveryOptionId = cartItems.deliveryOptionId;
    deliveryOptions.forEach((option) => {
        if (product.id === productId) {
            deliveryOption = option;
        }

    cartSummaryHTML += `
    <div class="cart-item-container
      js-cart-item-container-${matchingProduct.id}">
      <div class="delivery-date">
        Delivery date: Tuesday, June 21
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}" alt="">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary">
              Update
            </span>
            <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
            ${deliveryOptionsHTML(matchingProduct)}
        </div>
      </div>
    </div>
  `;
});

function deliveryOptionsHTML(matchingProduct, cartItems) {
    let deliveryOptionHTML = "";

    deliveryOptions.forEach((deliveryOptItem) => {
        const isChecked = cartItems.id === deliveryOptItem.id;
        const deliveryDay = dayjs().add(deliveryOptItem.delivery-days, "days");
        const deliveryDayFormated = deliveryDay.forEach("dddd, MMMM D");
        const priceString = deliveryOptions.priceCents === 0 ? "Free" : deliveryOptions.priceCents;

        deliveryOptionHTML += `
        <div class="delivery-option">
            <input type="radio" ${isChecked ? "checked" : ""}
              class="delivery-option-input"
              name="delivery-option-${matchingProduct.id}">
            <div>
              <div class="delivery-option-date">
                ${deliveryDayFormated}
              </div>
              <div class="delivery-option-price">
                ${formatCurrency(priceString)} shipping
              </div>
            </div>
          </div>
        `
    })
    return deliveryOptionHTML;
}

document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
        link.addEventListener('click', () => {
            const productId = link.dataset.productId;
            removeFromCart(productId);

            const container = document.querySelector(
                `.js-cart-item-container-${productId}`
            );
            container.remove();
        });
    });