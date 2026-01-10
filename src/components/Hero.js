export function Hero() {
    const content = {
        title: "1º Simpósio Ibero-Americano",
        subtitle: "Arqueologia, Bioantropologia e Patrimônio",
        date: "24 a 27 de Março de 2025"
    };

    return `
        <section id="home" class="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-32 pb-16 overflow-hidden bg-brand-bg">
            
            <div class="absolute inset-0 pattern-texture opacity-10 z-0"></div>

            <div class="absolute inset-0 z-0 hero-overlay-image opacity-30"></div>

            <div class="z-10 relative pl-8 md:pl-12 flex flex-col items-center">
                
                <span class="inline-block bg-brand-terra/20 text-brand-dark px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] indent-[0.2em] mb-6 mr-16 border border-brand-terra/30">
                    ${content.date}
                </span>

                <h1 class="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-brand-dark mb-6 leading-[0.9] drop-shadow-sm max-w-6xl">
                    ${content.title}
                </h1>
                
                <div class="w-32 h-1.5 bg-brand-terra rounded-full mb-8"></div>
                
                <h2 class="font-sans text-lg md:text-2xl text-brand-dark/70 font-medium max-w-4xl uppercase tracking-widest">
                    ${content.subtitle}
                </h2>

            </div>

            <div class="absolute bottom-0 w-full h-16 bg-brand-dark/5 border-t border-brand-dark/10 z-10">
                 <div class="h-full w-full pattern-greek opacity-30"></div>
            </div>
        </section>
    `;
}