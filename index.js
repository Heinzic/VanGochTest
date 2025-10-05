window.addEventListener('DOMContentLoaded', () => {
    const burgerButton = document.querySelector('.burger-button')
    const burgerMenu = document.querySelector('.burger-menu')
    const burgerIcons = document.querySelectorAll('.burger-icon')

    burgerButton.addEventListener("click", () => {
        burgerMenu.classList.toggle('burger-menu_open')
        burgerIcons.forEach((icon) => {
            icon.classList.toggle('burger-icon_open')
        })
    })
})
