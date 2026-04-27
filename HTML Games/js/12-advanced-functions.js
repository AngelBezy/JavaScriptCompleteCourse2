const btnElement = document.querySelector(".js-simple-btn");

const eventListner = () => {
    console.log('click');
};
btnElement.addEventListener('click', eventListner)
document.removeEventListener(eventListner);

btnElement.addEventListener('click', () => {
    console.log('click2');
});