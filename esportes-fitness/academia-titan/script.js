// MENU MOBILE

const navToggle = document.createElement('button');
navToggle.classList.add('menu-mobile');
navToggle.innerHTML = '<i class="fas fa-bars"></i>';

const headerContainer = document.querySelector('.header .container');
const navbar = document.querySelector('.navbar');

if (window.innerWidth <= 900) {
    headerContainer.appendChild(navToggle);
}

navToggle?.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// FECHAR MENU AO CLICAR

document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});

// HEADER SCROLL

window.addEventListener('scroll', () => {

    const header = document.querySelector('.header');

    if (window.scrollY > 100) {
        header.style.background = '#000';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,.4)';
    } else {
        header.style.background = 'rgba(0,0,0,.9)';
        header.style.boxShadow = 'none';
    }

});

// ANIMAÇÃO DE ENTRADA

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.program-card, .plan-card, .team-card, .testimonial-card, .about-image, .about-text'
).forEach(el => {

    el.classList.add('hidden');
    observer.observe(el);

});

// CONTADORES

const counters = document.querySelectorAll('.hero-numbers h3');

counters.forEach(counter => {

    const text = counter.innerText;

    const value = parseInt(
        text.replace(/\D/g, '')
    );

    let start = 0;

    const updateCounter = () => {

        const increment = value / 80;

        if (start < value) {

            start += increment;

            if (text.includes('m²')) {
                counter.innerText =
                    Math.floor(start).toLocaleString('pt-BR') + 'm²';
            }

            else if (text.includes('+')) {
                counter.innerText =
                    Math.floor(start).toLocaleString('pt-BR') + '+';
            }

            else {
                counter.innerText =
                    Math.floor(start);
            }

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = text;

        }

    };

    updateCounter();

});

// BOTÃO WHATSAPP FLUTUANTE

const whatsapp = document.createElement('a');

whatsapp.href = 'https://wa.me/5524999999999';
whatsapp.target = '_blank';

whatsapp.classList.add('whatsapp-float');

whatsapp.innerHTML =
'<i class="fab fa-whatsapp"></i>';

document.body.appendChild(whatsapp);

// EFEITO PARALLAX HERO

window.addEventListener('scroll', () => {

    const hero = document.querySelector('.hero');

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY =
        offset * 0.4 + 'px';

});

// SCROLL SUAVE

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute('href')
            );

        if (target) {

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});