export function Location() {
    return `
        <section id="local" class="py-20 relative bg-brand-sand/20 border-t border-brand-dark/5 overflow-hidden">
            
            <div class="absolute top-0 right-0 w-64 h-64 bg-brand-terra/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div class="container mx-auto px-6 relative z-10">
                
                <div class="text-center mb-16">
                    <span class="text-brand-green font-bold uppercase tracking-widest text-xs mb-2 block">Como Chegar</span>
                    <h3 class="font-serif text-4xl font-bold text-brand-dark mb-4">Local do Evento</h3>
                    <div class="w-24 h-1 bg-brand-terra mx-auto rounded-full"></div>
                </div>

                <div class="grid lg:grid-cols-2 gap-12 items-center">
                    
                    <div class="space-y-8">
                        
                        <div class="bg-white p-8 rounded-xl shadow-lg border border-brand-dark/5 relative overflow-hidden group hover:border-brand-terra/30 transition-colors">
                            <div class="absolute top-0 left-0 w-1 h-full bg-brand-terra"></div>
                            
                            <h4 class="font-serif text-2xl font-bold text-brand-dark mb-2">UFMS - Cidade Universitária</h4>
                            <p class="text-brand-terra font-bold text-sm uppercase tracking-wide mb-6">Auditório Multiuso</p>
                            
                            <div class="space-y-4 text-brand-dark/80">
                                <div class="flex items-start gap-3">
                                    <span class="text-xl">📍</span>
                                    <p class="leading-relaxed">
                                        Av. Costa e Silva, s/n - Universitário<br>
                                        Campo Grande - MS, 79070-900
                                    </p>
                                </div>
                                <div class="flex items-start gap-3">
                                    <span class="text-xl">🚗</span>
                                    <p class="leading-relaxed text-sm opacity-80">
                                        Acesso pela rotatória principal. Estacionamento disponível próximo ao complexo de auditórios.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col sm:flex-row gap-4">
                            <a href="https://www.google.com/maps/search/?api=1&query=UFMS+Campo+Grande" target="_blank" class="flex-1 flex items-center justify-center gap-2 py-4 bg-brand-green text-white rounded-lg font-bold uppercase tracking-wider text-xs shadow-md hover:bg-brand-dark transition-all hover:-translate-y-1">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/></svg>
                                Abrir no Google Maps
                            </a>
                            <a href="https://waze.com/ul?q=UFMS" target="_blank" class="flex-1 flex items-center justify-center gap-2 py-4 bg-brand-terra text-white rounded-lg font-bold uppercase tracking-wider text-xs shadow-md hover:bg-brand-dark transition-all hover:-translate-y-1">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.422 17.6c-.61-1.378-1.574-2.227-3.085-2.227-1.12 0-1.954.492-2.583 1.155l-.465-.46c.797-.89 1.942-1.54 3.32-1.54 1.914 0 3.012 1.07 3.655 2.593l.035.08c.594 1.332 1.413 2.053 2.656 2.053 1.258 0 1.97-.832 1.97-2.008 0-1.15-.69-1.965-1.928-1.965-.953 0-1.636.5-2.083 1.07l-.53-.487c.606-.82 1.575-1.427 2.87-1.427 1.814 0 2.924 1.257 2.924 2.983 0 1.62-1.07 2.822-2.825 2.822-1.623 0-2.846-1.03-3.64-2.857l-.29-.658zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm7.746 17.512c-.2.534-.533 1.008-1.012 1.383l-.703-.703c.316-.25.543-.58.648-.96l1.067.28z"/></svg>
                                Ir com Waze
                            </a>
                        </div>
                    </div>

                    <div class="relative h-[400px] bg-white p-2 rounded-xl shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3737.564778936657!2d-54.61587202399222!3d-20.50854348101416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9486e60b29c99121%3A0x6e7b8f042e12e389!2sUniversidade%20Federal%20de%20Mato%20Grosso%20do%20Sul!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                            width="100%" 
                            height="100%" 
                            style="border:0; border-radius: 0.75rem;" 
                            allowfullscreen="" 
                            loading="lazy" 
                            referrerpolicy="no-referrer-when-downgrade"
                            class="grayscale hover:grayscale-0 transition-all duration-500">
                        </iframe>
                    </div>

                </div>
            </div>

            <div class="absolute bottom-0 w-full h-10 opacity-10 pattern-greek-h"></div>
        </section>
    `;
}