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

document.addEventListener('DOMContentLoaded', App);