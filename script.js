document.addEventListener('DOMContentLoaded', () => {
    
    // --- ESTADO DA ACESSIBILIDADE ---
    let currentFontSize = 16;
    const bodyElement = document.body;

    const btnIncrease = document.getElementById('btn-increase-font');
    const btnDecrease = document.getElementById('btn-decrease-font');
    const btnContrast = document.getElementById('btn-toggle-contrast');

    btnIncrease.addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    btnDecrease.addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    btnContrast.addEventListener('click', () => {
        bodyElement.classList.toggle('high-contrast');
    });


    // --- DATA DRIVEN COMPONENT: CARROSSEL ---
    const depoimentos = [
        {
            texto: "Ajustamos nossa irrigação automatizada com os sensores da AgroTech e reduzimos o consumo de água em 28%. A colheita de soja deste ano bateu recorde da fazenda.",
            autor: "Ricardo Albuquerque - Fazenda Progresso (MT)"
        },
        {
            texto: "O mapeamento de pragas via inteligência artificial salvou nosso talhão de milho de um ataque severo de lagarta-do-cartucho. Economia direta em defensivos.",
            autor: "Juliana Mendes - Grupo Agrícola JM (GO)"
        },
        {
            texto: "Implementamos em 1.200 hectares. A centralização de dados climáticos nos permitiu planejar o plantio na janela analítica perfeita. Excelente retorno de capital.",
            autor: "Marcos Villela - AgroVillela (PR)"
        }
    ];

    const track = document.getElementById('carousel-track');
    let currentIdx = 0;

    depoimentos.forEach(dep => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-item';
        slide.innerHTML = `
            <p class="testimonial-text">"${dep.texto}"</p>
            <p class="testimonial-author">- ${dep.autor}</p>
        `;
        track.appendChild(slide);
    });

    const btnPrev = document.getElementById('carousel-prev');
    const btnNext = document.getElementById('carousel-next');

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIdx * 100}%)`;
    }

    btnNext.addEventListener('click', () => {
        currentIdx = (currentIdx + 1) < depoimentos.length ? currentIdx + 1 : 0;
        updateCarousel();
    });

    btnPrev.addEventListener('click', () => {
        currentIdx = (currentIdx - 1) >= 0 ? currentIdx - 1 : depoimentos.length - 1;
        updateCarousel();
    });


    // --- DATA DRIVEN COMPONENT: ACORDEÃO (FAQ) ---
    const faqs = [
        {
            pergunta: "Como a plataforma coleta os dados da minha fazenda?",
            resposta: "Utilizamos uma combinação de sensores IoT em solo, dados de estações meteorológicas de alta resolução e imagens de satélites atualizadas a cada 48 horas."
        },
        {
            pergunta: "É necessário ter internet em todo o campo?",
            resposta: "Não. Nossos sensores utilizam redes de longo alcance (LoRaWAN) que transmitem dados para uma central com sinal. O aplicativo móvel também funciona offline."
        },
        {
            pergunta: "Qual é o tempo médio de implementação do sistema?",
            resposta: "O setup inicial de software e mapeamento via satélite leva até 5 dias úteis. A instalação de sensores físicos depende da extensão da propriedade."
        }
    ];

    const accordionContainer = document.getElementById('faq-accordion');

    faqs.forEach((faq, index) => {
        const item = document.createElement('div');
        item.className = 'accordion-item';

        const header = document.createElement('button');
        header.className = 'accordion-header';
        header.setAttribute('aria-expanded', 'false');
        header.innerHTML = `
            <span>${faq.pergunta}</span>
            <i class="fa-solid fa-plus"></i>
        `;

        const content = document.createElement('div');
        content.className = 'accordion-content';
        content.innerHTML = `<p>${faq.resposta}</p>`;

        item.appendChild(header);
        item.appendChild(content);
        accordionContainer.appendChild(item);

        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            
            // Fecha todos os outros antes de abrir o atual
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.setAttribute('aria-expanded', 'false');
                h.nextElementSibling.style.maxHeight = null;
                h.querySelector('i').className = 'fa-solid fa-plus';
            });

            if (!isExpanded) {
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + "px";
                header.querySelector('i').className = 'fa-solid fa-minus';
            }
        });
    });

    // --- FORM SUBMIT HANDLING ---
    const form = document.getElementById('lead-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado pelo interesse! Um engenheiro agrônomo entrará em contato em até 2 horas úteis.');
        form.reset();
    });
});