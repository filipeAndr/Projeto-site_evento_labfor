export function Papers() {
    // Exemplo de dados (Depois você preenche com a lista real)
    const papers = [
        {
            title: "Antropologia Forense: Ferramenta oportuna na Identificação e Investigação do feminicídio",
            authors: "Bárbara Ferreira Ávila do Carmo",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Perfil Paleobiológico do indivíduo 17 (I-17) exumado do Cemitério Igreja Matriz de Santiago do Iguape, Cachoeira – BA",
            authors: "Claudia Minervina Souza",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Ancestralidade e desafios da Antropologia Forense a partir do Departamento de Antropologia Forense do IML Nina Rodrigues",
            authors: "Valentina da Silva Dias Pereira",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Análise de remanescentes ósseos de vítimas de feminicídio sob a perspectiva da Antropologia Forense",
            authors: "Letícia Flávia Furtado Cabral",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Arte e Necroturismo em Campo Grande - Cemitério Santo Antônio como Patrimônio Histórico Cultural",
            authors: "Sabrina Lini",
            area: "Arqueologia e Patrimônio",
            type: "arq",
            link: "#"
        },
        {
            title: "Alteração Morfológica do Processo Estiloide Temporal em Indivíduo Arqueológico de Santiago - BA: Um Provável Caso de Síndrome de Eagle",
            authors: "Claudia Minervina Souza",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Morte e vida no Cariri Paraibano: Análise bioantropológica dos remanescentes humanos resgatados do Sítio da Barra, Camalaú/PB",
            authors: "Jaciara Pereira Lima",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Lesiones permanentes resultantes de la deformación craneal intencional",
            authors: "Ricardo Ortega",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Análise da Relação Entre Características Dentárias Específicas e a Origem Ancestral Materna em Diferentes Grupos Étnicos",
            authors: "Fabrício Galdino Lopes",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "\"A morte é um mistério, o sepultamento um segredo\": Os cemitérios de Campo Grande/MS como espaços culturais",
            authors: "Maria Julia Marques",
            area: "Arqueologia e Patrimônio",
            type: "arq",
            link: "#"
        },
        {
            title: "Um estudo comparativo entre os objetos etnográficos Boe e Ejiwajegi no Museu das Culturas Dom Bosco",
            authors: "Glaucia Frederico Dutra e Silva",
            area: "Arqueologia e Patrimônio",
            type: "arq",
            link: "#"
        },
        {
            title: "Relevância das perícias antropológicas nos casos de feminicídios: implicações jurídicas e Direitos das vítimas",
            authors: "Giovanna de Souza Lima",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Identidade, Corpo e Espetacularização Indígena em Noticiários Regionais",
            authors: "David de França Brito",
            area: "Arqueologia e Patrimônio",
            type: "arq",
            link: "#"
        },
        {
            title: "Prevalência e Consequências da Osteoartrite na Coluna Vertebral: Estudo de Caso",
            authors: "Ana Cláudia Goes Rocha",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "Cemitérios como marcadores socioculturais",
            authors: "Liliana Simionatto",
            area: "Arqueologia e Patrimônio",
            type: "arq",
            link: "#"
        },
        {
            title: "Antropometria aplicada à Antropologia Forense para análise de ancestralidade",
            authors: "Janaína Silva Perozzi",
            area: "Bioantropologia e Forense",
            type: "bio",
            link: "#"
        },
        {
            title: "“Desocupa um pra colocar outro”: Exumações ordinárias e destinação dos remanescentes de jazigos sociais em ossuários comuns de Cemitérios Públicos",
            authors: "Priscila Lini",
            area: "Arqueologia e Patrimônio",
            type: "arq",
            link: "#"
        }
    ];

    return `
        <section id="trabalhos" class="py-20 bg-white relative border-t border-brand-dark/5">
            
            <div class="container mx-auto px-6 mb-12 text-center">
                <span class="text-brand-green font-bold uppercase tracking-widest text-xs mb-2 block">Anais do Evento</span>
                <h3 class="font-serif text-4xl font-bold text-brand-dark mb-6">Trabalhos Aprovados</h3>
                <p class="text-brand-dark/70 max-w-2xl mx-auto">
                    Confira a produção científica apresentada durante o simpósio. Clique no botão para visualizar o resumo ou pôster.
                </p>
                <div class="w-24 h-1 bg-brand-green mx-auto rounded-full mt-6"></div>
            </div>

            <div class="container mx-auto px-6 max-w-5xl">
                <div class="grid gap-6">
                    
                    ${papers.map(paper => `
                        <div class="group relative bg-brand-bg rounded-lg p-6 border border-brand-dark/10 hover:border-brand-terra transition-all hover:shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            
                            <div class="flex-1">
                                <span class="inline-block px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider mb-3 ${
                                    paper.type === 'bio' 
                                    ? 'bg-brand-green/10 text-brand-green border border-brand-green/20' 
                                    : 'bg-brand-terra/10 text-brand-terra border border-brand-terra/20'
                                }">
                                    ${paper.area}
                                </span>
                                
                                <h4 class="font-serif text-xl font-bold text-brand-dark mb-2 leading-tight group-hover:text-brand-terra transition-colors">
                                    ${paper.title}
                                </h4>
                                
                                <p class="text-sm text-brand-dark/60 font-medium">
                                    Autores: <span class="text-brand-dark/80">${paper.authors}</span>
                                </p>
                            </div>

                            

                            <div class="absolute left-0 top-0 bottom-0 w-1 ${paper.type === 'bio' ? 'bg-brand-green' : 'bg-brand-terra'} rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                    `).join('')}

                </div>

            </div>
        </section>
    `;
}

// Link para os PDF dos Papers:

//<a href="${paper.link}" target="_blank" class="shrink-0 flex items-center gap-2 px-5 py-3 bg-white border border-brand-dark/10 rounded font-bold text-xs uppercase tracking-widest text-brand-dark hover:bg-brand-dark hover:text-white transition-all shadow-sm">
//                                <span>Ler PDF</span>
//                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
//                            </a>


//Link para o Carderno de Resumos

// <div class="text-center mt-12">
//                    <a href="#" class="inline-block text-brand-dark font-bold underline decoration-brand-terra decoration-2 underline-offset-4 hover:text-brand-terra transition-colors">
//                        Baixar Caderno de Resumos Completo (PDF)
//                    </a>
//                </div>
//
//