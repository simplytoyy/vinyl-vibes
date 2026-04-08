"use strict"

const mainContainer = document.getElementById('container');

const images = document.querySelectorAll('.slide-image');

const selectButtonsContainer = document.createElement('div');

selectButtonsContainer.className = 'select-slide-buttons-container';

mainContainer.appendChild(selectButtonsContainer);

images.forEach((el, index)=> {
    const selectButton = document.createElement('div');
    selectButton.className = 'select-slide-buttons';
    selectButton.addEventListener('click', () => {
        setActiveSlide(index);
    });
    selectButtonsContainer.appendChild(selectButton);
})

function setActiveSlide(index) {
    images.forEach(img => img.classList.remove('active')); 
    images[index].classList.add('active');
}