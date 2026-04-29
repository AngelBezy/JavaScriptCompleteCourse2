import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

const  deliveryDay = dayjs().add(3, "days").format("dddd, MMMM D YYYY");
console.log(`Delivery on: ${deliveryDay}`);

// 1. Select the button by its ID
const testButton = document.getElementById('testButton');

// 2. Add the event listener
testButton.addEventListener('click', () => {
    const now = new Date();
    console.log(now);
    console.log('Button was clicked!');
});

 // Output example: Wed Apr 29 2026 16:54:59 GMT+0000
