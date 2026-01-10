export function Navbar() {
    const links = [
        { name: "Início", url: "index.html#home" }, // Adicionei index.html para garantir
        { name: "Sobre", url: "index.html#sobre" },
        { name: "Programação", url: "index.html#programacao" },
        { name: "Trabalhos", url: "index.html#trabalhos" },
        { name: "Palestrantes", url: "index.html#palestrantes" },
        { name: "Local", url: "index.html#local" }
    ];

    return `
        <nav class="relative w-full fixed z-50 bg-brand-sand/30 py-4 border-b border-brand-dark/10">
            <div class="container mx-auto px-6 flex justify-between items-center">
                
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
                
                <button class="lg:hidden text-brand-dark text-2xl p-2">
                    ☰
                </button>
            </div>
        </nav>
    `;
}