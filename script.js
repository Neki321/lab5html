'use strict'

document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger-menu');
    const nav = document.querySelector('.nav-menu');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // Анімація
            burger.classList.toggle('open');
        });
    }

    // Закривати меню при кліку на посилання
    document.querySelectorAll('.nav-btn').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });
});