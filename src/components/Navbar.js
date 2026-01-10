export function Navbar() {
    const links = [
        { name: "Início", url: "index.html#home" }, 
        { name: "Sobre", url: "index.html#sobre" },
        { name: "Programação", url: "index.html#programacao" },
        { name: "Trabalhos", url: "index.html#trabalhos" },
        { name: "Palestrantes", url: "index.html#palestrantes" },
        { name: "Local", url: "index.html#local" }
    ];

    return `
        <nav class="relative top-0 left-0 w-full z-50 bg-brand-sand/30 backdrop-blur border-b border-brand-dark/10 transition-all">
            <div class="container mx-auto px-6 py-4 flex justify-between items-center relative">
                
                <div class="h-12 md:h-14">
                   <a href="index.html">
                        <img src="assets/logos/pilar-verde.png" alt="Logo" class="h-full object-contain filter drop-shadow-sm">
                   </a>
                </div>

                <div class="hidden lg:flex space-x-6 xl:space-x-8 items-center">
                    ${links.map(link => 
                        `<a href="${link.url}" class="text-sm font-bold text-brand-dark/90 hover:text-brand-terra transition-colors uppercase tracking-wide">${link.name}</a>`
                    ).join('')}
                    
                    <a href="submissao.html" class="text-sm font-bold text-brand-dark/90 hover:text-brand-terra transition-colors uppercase tracking-wide border border-brand-dark/10 px-4 py-2 rounded hover:bg-brand-dark/5">
                        Submissão
                    </a>
                    
                    <button class="bg-brand-green text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg hover:bg-brand-dark transition transform hover:-translate-y-0.5">
                        Inscreva-se
                    </button>
                </div>
                
                <button onclick="toggleMenu()" class="lg:hidden text-brand-dark p-2 focus:outline-none">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
            </div>

            <div id="mobile-menu" class="hidden lg:hidden bg-brand-bg border-t border-brand-dark/10 absolute w-full left-0 top-full shadow-xl flex flex-col p-6 space-y-4">
                
                ${links.map(link => 
                    `<a href="${link.url}" onclick="toggleMenu()" class="block text-center py-3 text-sm font-bold text-brand-dark hover:text-brand-terra uppercase tracking-wide border-b border-brand-dark/5 hover:bg-brand-sand/20 rounded transition-colors">${link.name}</a>`
                ).join('')}

                <a href="submissao.html" class="block text-center py-3 text-sm font-bold text-brand-dark hover:text-brand-terra uppercase tracking-wide border border-brand-dark/10 rounded hover:bg-brand-dark/5">
                    Submissão
                </a>

                <button class="w-full bg-brand-green text-white py-3 rounded-lg text-sm font-bold shadow-md uppercase tracking-wide">
                    Inscreva-se
                </button>
            </div>

        </nav>
    `;
}