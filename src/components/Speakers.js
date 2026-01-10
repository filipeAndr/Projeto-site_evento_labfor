export function Speakers() {
    const speakersData = [
        {
            name: "Carlos Eduardo Palhares Machado",
            role: "Diretor do Instituto Nacional de Criminalística - PF",
            bio: "Doutor em Ciências (Patologia/Medicina Legal) pela USP. Coordenador do Grupo de Pesquisa em Antropologia Forense e Identificação de Pessoas (CNPq – PF). Organizador da obra referência 'Tratado de Antropologia Forense'.",
            link: "http://lattes.cnpq.br/7090860536737106",
            image: "assets/img/speakers/palhares.jpg" 
        },
        {
            name: "Claudia Regina Plens",
            role: "Professora da UNIFESP",
            bio: "Doutora em Arqueologia pela USP. Responsável pelo NEPAAF (Núcleo de Estudo e Pesquisa em Arqueologia e Antropologia Forense) e pelo grupo Territórios e Direitos Humanos.",
            link: "http://lattes.cnpq.br/2142424336909827",
            image: "assets/img/speakers/plens.jpg"
        },
        {
            name: "Alexandre Raphael Deitos",
            role: "Perito Criminal Federal",
            bio: "Especialista em Antropologia Forense e Genética. Organizador do 'Tratado de Antropologia Forense'. Atua diretamente em casos complexos de identificação humana e perícia criminal.",
            link: "http://lattes.cnpq.br/3192899220159930",
            image: "assets/img/speakers/deitos.jpg"
        },
        {
            name: "Aluísio Trindade",
            role: "Ex-Perito Médico Legista PCDF",
            bio: "Fundador do Laboratório de Antropologia Forense do IML-DF. Mestre em Genética de Populações pela UnB. Possui vasta experiência em genética forense e identificação em desastres coletivos.",
            link: null,
            image: "assets/img/speakers/aluisio.jpeg"
        },
        {
            name: "Antonio Carlos de Souza Lima",
            role: "Professor Titular (Aposentado) UFRJ",
            bio: "Doutor em Antropologia Social pelo Museu Nacional. Foi chefe do Depto. de Antropologia do Museu Nacional e Coordenador da Área de Antropologia na CAPES. Atua no PPGAS da UFMS.",
            link: null,
            image: "assets/img/speakers/Antonio-carlos.jpeg"
        },
        {
            name: "Carlos Frederico Marés de Souza Filho",
            role: "Jurista e Ex-Presidente da FUNAI",
            bio: "Doutor em Direito. Foi Procurador-Geral do Estado do Paraná e Presidente da Fundação Cultural de Curitiba. Dedica-se à proteção jurídica de bens culturais e direitos socioambientais.",
            link: null,
            image: "assets/img/speakers/carlos.jpg"
        },
        {
            name: "Ricardo Ruiz Ortega",
            role: "Perito Judicial Internacional",
            bio: "Doutor em Engenharia Biomédica e Mestre em Arqueologia Forense (Cranfield). Professor de Antropologia Forense na Espanha. Atua na identificação humana na Europa, América Latina e África.",
            link: null,
            image: "assets/img/speakers/ricardo-ruiz.jpg"
        },
        {
            name: "Rubén Buitron",
            role: "Arqueólogo (Peru)",
            bio: "Graduado pela Universidad Nacional Mayor de San Marcos. Especialista em Conservação de Bens Culturais. Participou de escavações no Museu do Sítio Huaca Pucllana.",
            link: null,
            image: "assets/img/speakers/rubén.jpg"
        },
        {
            name: "Virginia Andrea Urquizu",
            role: "Antropóloga Forense (EAAF)",
            bio: "Membro da renomada Equipe Argentina de Antropologia Forense desde 2007. Atua na investigação de desaparecidos da Ditadura Militar e na identificação de soldados do Conflito do Atlântico Sul.",
            link: null,
            image: "assets/img/speakers/virginia.jpg"
        }
    ];

    return `
        <section id="palestrantes" class="py-20 bg-brand-bg relative">
            
            <div class="container mx-auto px-6 mb-16 text-center">
                <h3 class="font-serif text-4xl font-bold text-brand-dark mb-4">Palestrantes Convidados</h3>
                <p class="text-brand-dark/70 max-w-2xl mx-auto text-lg">
                    Reunimos as maiores autoridades em arqueologia, antropologia forense e direito patrimonial.
                </p>
                <div class="w-24 h-1 bg-brand-terra mx-auto rounded-full mt-6"></div>
            </div>

            <div class="container mx-auto px-6 max-w-7xl">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    ${speakersData.map(speaker => `
                        <div class="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-dark/5 flex flex-col h-full overflow-hidden relative">
                            
                            <div class="h-1.5 w-full bg-gradient-to-r from-brand-terra to-brand-gold"></div>

                            <div class="p-8 flex-1 flex flex-col items-center text-center">
                                
                                <div class="w-32 h-32 mb-6 relative">
                                    <div class="absolute inset-0 rounded-full border-4 border-brand-sand/30 group-hover:border-brand-terra transition-colors duration-300"></div>
                                    <img src="${speaker.image}" alt="${speaker.name}" class="w-full h-full object-cover rounded-full shadow-md p-1 bg-white">
                                </div>

                                <h4 class="font-serif text-xl font-bold text-brand-dark mb-2 leading-tight group-hover:text-brand-terra transition-colors">
                                    ${speaker.name}
                                </h4>
                                <span class="text-xs font-bold uppercase tracking-widest text-brand-terra mb-4 block">
                                    ${speaker.role}
                                </span>
                                
                                <div class="w-16 h-px bg-black/10 mb-5"></div>

                                <p class="text-brand-dark/80 text-sm leading-relaxed font-light mb-6 flex-1 text-justify md:text-center">
                                    ${speaker.bio}
                                </p>

                                ${speaker.link ? `
                                    <a href="${speaker.link}" target="_blank" class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green hover:text-brand-dark transition-colors mt-auto border border-brand-green/30 px-4 py-2 rounded-full hover:bg-brand-green/10">
                                        Currículo Lattes 
                                        <span>↗</span>
                                    </a>
                                ` : ''}
                            </div>
                            
                            <div class="h-2 w-full opacity-10 pattern-greek-h"></div>
                        </div>
                    `).join('')}

                </div>
            </div>
        </section>
    `;
}