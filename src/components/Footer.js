export function Footer() {
    // Adicionei a propriedade 'url' para cada parceiro
    const partners = {
        realizacao: [
            { 
                name: "LABFOR", 
                src: "assets/logos/labfor.png", 
                url: "https://www.instagram.com/labfor_ufms/" // Link sugerido (Instagram)
            },
            { 
                name: "UFMS", 
                src: "assets/logos/ufms.png", 
                url: "https://www.ufms.br" 
            },
            { 
                name: "IPHAN", 
                src: "assets/logos/iphan.png", 
                url: "https://www.gov.br/iphan/pt-br" 
            }
        ],
        financiamento: [
            { 
                name: "Fundect", 
                src: "assets/logos/fundect.png", 
                url: "https://www.fundect.ms.gov.br" 
            }
        ],
        apoio: [
            { 
                name: "UCDB", 
                src: "assets/logos/ucdb.png", 
                url: "https://www.ucdb.br" 
            }
        ]
    };

    const developer = {
        name: "Filipe Andrade",
        github: "https://github.com/filipeAndr",
        instagram: "https://www.instagram.com/andr.filipe_/"
    };

    return `
        <footer class="bg-brand-dark text-brand-bg border-t-4 border-brand-terra relative font-sans">
            
            <div class="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 mb-8">
                
                <div>
                    <h4 class="font-serif text-xl font-bold mb-4 text-brand-gold">I SIABP 2025</h4>
                    <p class="text-sm text-white/70 leading-relaxed mb-4">
                        Promovendo o encontro da ciência com a história. Uma oportunidade única de intercâmbio acadêmico e técnico-científico no coração do Mato Grosso do Sul.
                    </p>
                    <div class="flex gap-4 opacity-50 hover:opacity-100 transition-opacity">
                        <a href="https://www.instagram.com/labfor_ufms/" target="_blank" class="hover:text-brand-gold">Instagram</a>
                    </div>
                </div>

                <div>
                    <h4 class="font-serif text-lg font-bold mb-4 text-white">Navegação</h4>
                    <ul class="space-y-2 text-sm text-white/70">
                        <li><a href="index.html#home" class="hover:text-brand-gold transition-colors">Início</a></li>
                        <li><a href="index.html#trabalhos" class="hover:text-brand-gold transition-colors">Anais / Trabalhos</a></li> 
                        <li><a href="index.html#palestrantes" class="hover:text-brand-gold transition-colors">Palestrantes</a></li>
                        <li><a href="index.html#local" class="hover:text-brand-gold transition-colors">Como Chegar?</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="font-serif text-lg font-bold mb-4 text-white">Contato</h4>
                    <p class="text-sm text-white/70 mb-2">
                        <strong>Dúvidas?</strong><br>
                        labfor.ufms@gmail.com
                    </p>
                    <p class="text-sm text-white/70">
                        <strong>Local:</strong><br>
                        UFMS - Cidade Universitária<br>
                        Campo Grande, MS
                    </p>
                </div>
            </div>

            <div class="bg-brand-bg py-10 relative">
                <div class="absolute top-0 w-full h-2 bg-gradient-to-r from-brand-terra to-brand-dark opacity-20"></div>

                <div class="container mx-auto px-6">
                    <div class="grid md:grid-cols-3 gap-8 text-center items-start">
                        
                        <div class="flex flex-col items-center">
                            <h5 class="text-brand-terra text-xs font-bold uppercase tracking-widest mb-4 border-b border-brand-terra/20 pb-1 w-full max-w-[150px]">Realização</h5>
                            <div class="flex flex-wrap justify-center gap-6 items-center">
                                ${partners.realizacao.map(partner => `
                                    <a href="${partner.url}" target="_blank" rel="noopener noreferrer" class="group transition-transform hover:scale-105">
                                        <img src="${partner.src}" alt="${partner.name}" class="h-10 md:h-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity">
                                    </a>
                                `).join('')}
                            </div>
                        </div>

                        <div class="flex flex-col items-center">
                            <h5 class="text-brand-terra text-xs font-bold uppercase tracking-widest mb-4 border-b border-brand-terra/20 pb-1 w-full max-w-[150px]">Financiamento</h5>
                            <div class="flex justify-center items-center">
                                ${partners.financiamento.map(partner => `
                                    <a href="${partner.url}" target="_blank" rel="noopener noreferrer" class="group transition-transform hover:scale-105">
                                        <img src="${partner.src}" alt="${partner.name}" class="h-12 md:h-16 object-contain opacity-80 group-hover:opacity-100 transition-opacity">
                                    </a>
                                `).join('')}
                            </div>
                        </div>

                        <div class="flex flex-col items-center">
                            <h5 class="text-brand-terra text-xs font-bold uppercase tracking-widest mb-4 border-b border-brand-terra/20 pb-1 w-full max-w-[150px]">Apoio</h5>
                            <div class="flex justify-center items-center">
                                ${partners.apoio.map(partner => `
                                    <a href="${partner.url}" target="_blank" rel="noopener noreferrer" class="group transition-transform hover:scale-105">
                                        <img src="${partner.src}" alt="${partner.name}" class="h-12 md:h-16 object-contain opacity-80 group-hover:opacity-100 transition-opacity">
                                    </a>
                                `).join('')}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div class="bg-[#2a1a17] py-6 text-center border-t border-white/5 flex flex-col gap-3">
                
                <p class="text-xs text-white/30 font-light">
                    © 2025 SIABP - Simpósio Ibero-Americano de Arqueologia, Bioantropologia e Patrimônio. Todos os direitos reservados.
                </p>

                <div class="flex justify-center items-center gap-3 text-[10px] text-white/20 font-light uppercase tracking-widest">
                    <span>Desenvolvido por <strong class="text-white/30">${developer.name}</strong></span>
                    
                    <span class="w-px h-3 bg-white/10"></span>
                    
                    <a href="${developer.github}" target="_blank" class="flex items-center gap-1 hover:text-white transition-colors group">
                        <svg class="w-3 h-3 opacity-70 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        GitHub
                    </a>
                    
                    <span class="w-px h-3 bg-white/10"></span>
                    
                    <a href="${developer.instagram}" target="_blank" class="flex items-center gap-1 hover:text-brand-terra transition-colors group">
                        <svg class="w-3 h-3 opacity-70 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                        Instagram
                    </a>
                </div>

            </div>
        </footer>
    `;
}