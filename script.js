document.addEventListener('DOMContentLoaded', () => {
    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });

    // Animação de entrada para elementos
    const slideUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-slide-up').forEach(el => {
        slideUpObserver.observe(el);
    });

    // Animação do contador de estatísticas
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numberEl = entry.target.querySelector('.stat-number');
                const target = parseInt(numberEl.dataset.target, 10);
                let current = 0;
                const increment = target / 100;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    numberEl.textContent = Math.floor(current);
                }, 20);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stat-item').forEach(item => statsObserver.observe(item));

    // Lightbox da Galeria
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                lightbox.style.display = 'flex';
                lightboxImg.src = item.src;
            });
        });

        const closeLightbox = () => {
            lightbox.style.display = 'none';
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // --- LÓGICA DO CARROSSEL DE DEPOIMENTOS ---
    const track = document.querySelector('.testimonial-carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.next-btn');
        const prevButton = document.querySelector('.prev-btn');
        const dotsNav = document.querySelector('.carousel-dots');
        const slideWidth = slides[0].getBoundingClientRect().width;
        let currentIndex = 0;
        let autoPlayInterval;

        // Cria os pontos de navegação
        slides.forEach((slide, index) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            dotsNav.appendChild(dot);
            
            dot.addEventListener('click', () => {
                moveToSlide(index);
                resetAutoPlay();
            });
        });

        const dots = Array.from(dotsNav.children);

        // Função para mover para o slide
        const moveToSlide = (targetIndex) => {
            track.style.transform = 'translateX(-' + slideWidth * targetIndex + 'px)';
            dots[currentIndex].classList.remove('active');
            dots[targetIndex].classList.add('active');
            currentIndex = targetIndex;
        };

        // Navegação pelos botões
        nextButton.addEventListener('click', () => {
            const nextIndex = (currentIndex + 1) % slides.length;
            moveToSlide(nextIndex);
            resetAutoPlay();
        });

        prevButton.addEventListener('click', () => {
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            moveToSlide(prevIndex);
            resetAutoPlay();
        });

        // Função para autoplay
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(() => {
                const nextIndex = (currentIndex + 1) % slides.length;
                moveToSlide(nextIndex);
            }, 5000); // Muda de slide a cada 5 segundos
        };

        const resetAutoPlay = () => {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        };

        // Pausa o autoplay ao passar o mouse
        track.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        track.parentElement.addEventListener('mouseleave', () => startAutoPlay());

        // Inicia o carrossel
        startAutoPlay();
    }

    // --- NOVA LÓGICA PARA O FAQ (ACORDEÃO) ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Opcional: Fecha todos os outros itens
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Se não estava ativo, abre este
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // --- LÓGICA DO FORMULÁRIO DE AGENDAMENTO (ATUALIZADA) ---
    const agendamentoForm = document.getElementById('agendamento-form');
    if (agendamentoForm) {
        const statusMessage = document.getElementById('agendamento-status');
        agendamentoForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nome = agendamentoForm.querySelector('input[name="nome"]').value;
            const data = agendamentoForm.querySelector('input[name="data"]').value;
            const hora = agendamentoForm.querySelector('select[name="hora"]').value;

            if (!nome || !data || !hora) {
                statusMessage.textContent = 'Por favor, preencha todos os campos.';
                statusMessage.style.color = 'red';
                return;
            }

            const [ano, mes, dia] = data.split('-');
            const dataFormatada = `${dia}/${mes}/${ano}`;

            const numeroAcademia = '5585999998888';
            let mensagem = `Olá! Gostaria de agendar uma aula experimental.\n\n`;
            mensagem += `*Nome:* ${nome}\n`;
            mensagem += `*Data:* ${dataFormatada}\n`;
            mensagem += `*Horário:* ${hora}`;

            const linkWhatsapp = `https://wa.me/${numeroAcademia}?text=${encodeURIComponent(mensagem)}`;
            window.open(linkWhatsapp, '_blank');

            statusMessage.textContent = 'Quase lá! Clique em "Enviar" no WhatsApp para confirmar.';
            statusMessage.style.color = 'green';
            agendamentoForm.reset();
        });
    }
});