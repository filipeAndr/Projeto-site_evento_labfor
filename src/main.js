// Importando os componentes
import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { Schedule } from './components/Schedule.js';
import { Speakers } from './components/Speakers.js';
import { Papers } from './components/Papers.js';
import { Location } from './components/Location.js';
import { Footer } from './components/Footer.js';

// Função para renderizar tudo
function App() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        ${Navbar()}
        ${Hero()}
        ${About()}
        ${Speakers()}
        ${Papers()}
        ${Schedule()} 
        ${Location()}
        ${Footer()}
    `;
}

window.toggleMenu = function() {
    const menu = document.getElementById('mobile-menu');
    
    // Se o menu existe, troca a classe 'hidden' (mostra ou esconde)
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

document.addEventListener('DOMContentLoaded', App);