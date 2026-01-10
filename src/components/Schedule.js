export function Schedule() {
    // Dados consolidados (Excel + Cartaz)
    const scheduleData = [
        {
            date: "24/03",
            dayInfo: "Mesa de Abertura às 19:00h",
            bgClass: "bg-brand-sand/50 text-brand-dark",
            speakers: [
                {
                    time: "19:00",
                    name: "Mesa de Abertura",
                    topic: "Cerimônia de Início com Autoridades",
                    location: "Auditório Multiuso"
                },
                {
                    time: "19:30",
                    name: "Carlos Eduardo Palhares Machado e Alexandre Raphael Deitos",
                    topic: "Caso Dom Phillips e Bruno Pereira: Atuação pericial em local de crime",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:15",
                    name: "Claudia Regina Plens",
                    topic: "Rastreando o Passado: A Arqueologia Forense em Causas Históricas e Humanitárias",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:45",
                    name: "Debate",
                    topic: "Sessão de Perguntas",
                    location: "Auditório Multiuso"
                }
            ]
        },
        {
            date: "25/03",
            dayInfo: "Início às 19:10h",
            bgClass: "bg-brand-terra text-white",
            speakers: [
                {
                    time: "19:10",
                    name: "Ricardo Ruiz Ortega",
                    topic: "Antropologia do conflito armado: Entre Guerras, Campos de Concentração e Ditaduras",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:05",
                    name: "Rubén Hector Buitron Picharde",
                    topic: "Produção e Variabilidade dos Fardos Funerários do Necrópole de Huaca Cao Viejo - Costa Norte Peruana",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:45",
                    name: "Debate",
                    topic: "Sessão de Perguntas",
                    location: "Auditório Multiuso"
                }
            ]
        },
        {
            date: "26/03",
            dayInfo: "Início às 19:10h",
            bgClass: "bg-brand-sand/50 text-brand-dark",
            speakers: [
                {
                    time: "19:10",
                    name: "Virginia Andrea Urquizu",
                    topic: "Projeto Humanitário Malvinas (PPH), desenvolvimento, trabalho de campo e processos de identificação",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:05",
                    name: "Aluísio Trindade",
                    topic: "Antropologia Forense e Direitos Humanos: Desaparecidos Políticos e identificações em Desastre Coletivo",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:45",
                    name: "Debate",
                    topic: "Sessão de Perguntas",
                    location: "Auditório Multiuso"
                }
            ]
        },
        {
            date: "27/03",
            dayInfo: "Encerramento",
            bgClass: "bg-brand-terra text-white",
            speakers: [
                {
                    time: "19:00",
                    name: "Solenidade de Encerramento",
                    topic: "Cerimônia Oficial",
                    location: "Auditório Multiuso"
                },
                {
                    time: "19:10",
                    name: "Antonio Carlos de Souza Lima",
                    topic: "Arquivos antropológicos e direitos indígenas – possibilidades",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:05",
                    name: "Carlos Frederico Marés de Souza Filho",
                    topic: "Bens culturais e sua proteção jurídica",
                    location: "Auditório Multiuso"
                },
                {
                    time: "20:45",
                    name: "Encerramento",
                    topic: "Perguntas finais e mensagem de encerramento",
                    location: "Auditório Multiuso"
                }
            ]
        }
    ];

    return `
        <section id="programacao" class="py-20 relative bg-brand-bg">
            
            <div class="container mx-auto px-6 mb-12 text-center">
                <h3 class="font-serif text-4xl font-bold text-brand-dark mb-4">Programação Oficial</h3>
                <p class="text-brand-dark/70 max-w-2xl mx-auto">Confira os horários e temas detalhados de cada palestra.</p>
                <div class="w-24 h-1 bg-brand-terra mx-auto rounded-full mt-4"></div>
            </div>

            <div class="container mx-auto max-w-5xl shadow-2xl rounded-lg overflow-hidden border border-brand-dark/10">
                
                <div class="bg-brand-green h-14 relative flex items-center justify-center overflow-hidden border-b-4 border-brand-gold">
                    <div class="absolute inset-0 pattern-greek-h opacity-30 invert"></div>
                </div>

                <div class="flex flex-col">
                    ${scheduleData.map(day => `
                        <div class="${day.bgClass} flex flex-col md:flex-row border-b border-black/5 last:border-0 transition hover:brightness-105">
                            
                            <div class="p-6 md:p-8 md:w-1/4 flex flex-col justify-center items-center md:items-start border-b md:border-b-0 md:border-r border-black/10">
                                <span class="text-4xl font-serif font-bold leading-none mb-2">${day.date}</span>
                                <span class="text-xs font-bold opacity-80 uppercase tracking-widest text-center md:text-left">${day.dayInfo}</span>
                            </div>

                            <div class="p-6 md:p-8 md:w-3/4 flex flex-col gap-6 justify-center">
                                ${day.speakers.map(speaker => `
                                    <div class="relative pl-4 border-l-2 border-current/30">
                                        <div class="flex flex-col md:flex-row md:items-baseline gap-2 mb-1">
                                            <span class="font-mono text-sm font-bold opacity-70 bg-black/10 px-2 py-0.5 rounded w-fit min-w-[60px] text-center">${speaker.time}</span>
                                            <h4 class="font-bold text-lg leading-tight">${speaker.name}</h4>
                                        </div>
                                        <div class="flex flex-col md:flex-row gap-2 md:gap-6 text-sm opacity-90 font-light">
                                            <span class="font-medium">📚 ${speaker.topic}</span>
                                            <span class="opacity-75 text-xs md:text-sm flex items-center gap-1 whitespace-nowrap">📍 ${speaker.location}</span>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="bg-brand-green text-white relative border-t-4 border-brand-gold">
                    <div class="relative z-10 py-8 text-center px-4">
                        <h4 class="font-bold text-xl uppercase tracking-widest mb-2 text-brand-gold">Sessão de Pôsters</h4>
                        <p class="text-white/90 text-lg font-light">
                            Dias 25/03 e 26/03 <span class="mx-2 opacity-50">•</span> 16:00 às 18:30
                        </p>
                        <span class="text-xs opacity-60 mt-2 block">Local a definir • Coffee-break às 18:30</span>
                    </div>
                    <div class="absolute bottom-0 w-full h-10 opacity-20 invert pattern-greek-h"></div>
                </div>

            </div>
        </section>
    `;
}