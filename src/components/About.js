export function About() {
    return `
        <section id="sobre" class="py-20 bg-brand-sand/30 relative overflow-hidden">
            
            <div class="container mx-auto px-6 mb-16 text-center max-w-4xl">
                <h3 class="font-serif text-4xl font-bold text-brand-dark mb-6">Sobre o Congresso</h3>
                <div class="w-24 h-1 bg-brand-terra mx-auto rounded-full mt-4 mb-6"></div>
                <p class="text-lg text-brand-dark/80 leading-relaxed">
                    Dos dias 24 a 27 de março de 2025, uma programação única os espera na cidade universitária da Universidade Federal de Mato Grosso do Sul, que, em conjunto com o Instituto do Patrimônio Histórico e Artístico Nacional – Superintendência MS, idealizaram esse simpósio com muita dedicação.
                </p>
            </div>

            <div class="container mx-auto px-6 relative pb-24">
                
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-0 items-start">
                    
                    <div class="lg:col-start-5 lg:col-span-8 bg-brand-dark text-white rounded-lg shadow-2xl flex overflow-hidden min-h-[380px] relative z-0">
                        <div class="p-8 md:p-12 flex-1 order-2 md:order-1">
                            <p class="leading-loose text-white/95 text-sm md:text-base p-8 md:text-justify ">
                                O I Simpósio Ibero-Americano de Arqueologia, Bioantropologia e Patrimônio tem por objetivo reunir profissionais de altíssimo nível científico, técnico e acadêmico, de países da América-Latina e Península Ibérica para realizar discussões qualificadas e troca de experiências sobre a ação forense humanitária, salvaguarda, conservação e divulgação do patrimônio cultural, arqueológico e bioantropológico, compartilhando práticas exitosas. Um evento deste porte e qualidade pretende trazer ao estado de Mato Grosso do Sul uma oportunidade de intercâmbio acadêmico e técnico científico, entre estudantes, profissionais e entusiastas da área.
                            </p>
                        </div>
                        <div class="w-16 bg-brand-gold/10 pattern-greek-v opacity-30 border-l border-white/10 order-1 md:order-2 flex-shrink-0"></div>
                    </div>

                    <div class="lg:col-span-7 lg:-mt-24 relative z-10 bg-brand-terra text-white rounded-lg shadow-2xl flex overflow-hidden transform transition hover:-translate-y-1 duration-500">
                        <div class="w-16 bg-brand-dark/20 pattern-greek-v opacity-40 border-r border-white/10 flex-shrink-0"></div>
                        <div class="p-8 md:p-12 flex-1">
                            <p class="leading-loose text-white/95 text-sm md:text-base text-justify font-medium">
                                Assim, a programação propõe um evento de porte e elevada qualidade técnico-científica, trazendo as mais atualizadas informações em Arqueologia, Bioantropologia e Patrimônio (material e imaterial) proporcionando à comunidade acadêmica, profissionais de segurança pública, gestores de municípios, estados e órgãos públicos, organizações da sociedade civil e demais interessados na área uma oportunidade única de troca de experiências e boas práticas em conservação e salvaguarda de materiais arqueológicos, bioantropológicos e bens culturais.
                            </p>
                        </div>
                    </div>

                    <a href="submissao.html" class="lg:col-start-6 lg:col-span-7 lg:-mt-12 relative z-20 bg-brand-green text-white rounded-lg shadow-xl flex flex-col overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl duration-500 min-h-[350px] group cursor-pointer block">
    
                        <div class="p-8 md:p-16 flex-1 flex flex-col justify-center"> 
                                <p class="leading-loose text-white/95 text-sm md:text-base text-center md:text-justify font-medium mb-6">
                                Convidamos pesquisadores e pesquisadoras, desde a graduação à pós-graduação, além de profissionais técnicos da área, a submeterem seus trabalhos investigativos em andamento, para esta que será uma oportunidade única de encontro e troca de conhecimentos.
                                </p>
                                
                                <div class="text-center md:text-right">
                                    <span class="inline-block border-b border-brand-gold text-brand-gold font-bold uppercase tracking-widest text-xs pb-1 group-hover:text-white group-hover:border-white transition-colors">
                                        Clique para Submeter →
                                    </span>
                                </div>
                        </div>

                        <div class="absolute pattern-greek-v top-0 right-0 h-full w-12 bg-brand-dark/20 border-l border-white/10 opacity-30">
                        </div>
                    </a>

                </div>
            </div>

            <div class="container mx-auto px-6 mt-12">
                <div class="bg-brand-green/10 border border-brand-green rounded-xl overflow-hidden relative shadow-lg">
                     <div class="flex flex-col md:flex-row">
                        <div class="md:w-1/3 bg-white min-h-[250px] relative overflow-hidden group rounded-lg border border-brand-dark/5 flex items-center justify-center p-8 hover:shadow-lg transition-all duration-500">
                             
                             <div class="absolute inset-0 pattern-texture opacity-10"></div>
                             
                             <div class="relative z-10 w-full h-full flex items-center justify-center">
                                <img 
                                    src="assets/logos/Labfor1.png" 
                                    alt="Logo LABFOR" 
                                    class="max-w-[80%] max-h-[80%] object-contain opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                                >
                             </div>
                        </div>

                        <div class="md:w-2/3 p-8 md:p-12 relative bg-brand-terra text-white">
                            <div class="absolute top-0 right-0 h-full w-12 pattern-greek-v opacity-20 pointer-events-none"></div>

                            <h4 class="font-serif text-2xl md:text-3xl font-bold mb-4">Laboratório de Bioantropologia e Antropologia Forense</h4>
                            <p class="mb-8 opacity-90 leading-relaxed max-w-2xl">
                                É um espaço destinado ao desenvolvimento de atividades de ensino, pesquisa, extensão e inovação nas áreas de Ensino-Aprendizagem, Estudos em Antropologia, Bioantropologia e Arqueologia Forense.
                            </p>
                            
                            <div class="flex flex-wrap gap-4 relative z-10">
                                <a href="https://labfor-fach.ufms.br/" class="px-6 py-3 bg-brand-dark text-white text-sm font-bold uppercase tracking-wider rounded hover:bg-brand-gold hover:text-brand-dark transition-colors shadow-lg">
                                    Saiba Mais
                                </a>
                                <a href="https://www.instagram.com/labfor.ufms/" class="px-6 py-3 border border-white/30 text-white text-sm font-bold uppercase tracking-wider rounded hover:bg-white hover:text-brand-terra transition-colors">
                                    Siga no Instagram
                                </a>
                            </div>
                        </div>
                     </div>
                </div>
            </div>

        </section>
    `;
}