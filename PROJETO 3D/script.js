
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // CONFIGURAÇÕES
    // =====================================

    const whatsappNumber = "5562999619437";

    const header = document.getElementById("header");
    const menu = document.getElementById("menu");
    const menuToggle = document.getElementById("menu-toggle");

    const revealElements = document.querySelectorAll(".reveal");
    const faqItems = document.querySelectorAll(".faq-item");
    const whatsappLinks = document.querySelectorAll(".whatsapp-link");
    const serviceLinks = document.querySelectorAll("[data-message]");


    // =====================================
    // MENU MOBILE
    // =====================================

    function closeMenu() {
        if (!menu || !menuToggle) return;

        menu.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menu && menuToggle) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen = menu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

        document.querySelectorAll(".menu a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });

    }


    // =====================================
// SCROLL SUAVE PERSONALIZADO
// =====================================

let scrollAnimation = null;

document.addEventListener("click", event => {

    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    // Não interfere nos botões que abrem o WhatsApp
    if (link.matches(".whatsapp-link, [data-message]")) return;

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.getElementById(targetId.substring(1));

    if (!target) return;

    event.preventDefault();

    closeMenu();

    // Cancela uma animação anterior, caso exista
    if (scrollAnimation) {
        cancelAnimationFrame(scrollAnimation);
    }

    const startPosition = window.scrollY;
    const headerHeight = header ? header.offsetHeight : 0;

    const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        12;

    const distance = targetPosition - startPosition;
    const duration = 850;
    const startTime = performance.now();

    // Evita que o CSS interfira na animação personalizada
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    function animateScroll(currentTime) {

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Curva de aceleração e desaceleração
        const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(
            0,
            startPosition + distance * ease
        );

        if (progress < 1) {

            scrollAnimation = requestAnimationFrame(animateScroll);

        } else {

            scrollAnimation = null;
            document.documentElement.style.scrollBehavior = previousBehavior;

        }

    }

    scrollAnimation = requestAnimationFrame(animateScroll);

});


    // =====================================
    // HEADER NO SCROLL
    // =====================================

    function updateHeader() {

        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 50);

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // ANIMAÇÕES DE SCROLL
    // =====================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.10,
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

        document.documentElement.classList.add("js-ready");

    } else {

        revealElements.forEach(element => {
            element.classList.add("show");
        });

    }


    // =====================================
    // PERGUNTAS FREQUENTES
    // =====================================

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", () => {

            const isOpen = item.classList.contains("active");

            faqItems.forEach(otherItem => {

                otherItem.classList.remove("active");

                const otherAnswer = otherItem.querySelector(".faq-answer");
                const otherQuestion = otherItem.querySelector(".faq-question");

                if (otherAnswer) otherAnswer.style.maxHeight = null;

                if (otherQuestion) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                }

            });

            if (!isOpen) {

                item.classList.add("active");
                answer.style.maxHeight = answer.scrollHeight + "px";
                question.setAttribute("aria-expanded", "true");

            }

        });

    });


    // =====================================
    // WHATSAPP
    // =====================================

    function openWhatsApp(message) {

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");

    }


    // BOTÕES GERAIS

    whatsappLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            openWhatsApp(
                "Olá! Conheci a Oficina 3D Piri pelo site e gostaria de solicitar um orçamento."
            );

        });

    });


    // BOTÕES DE SERVIÇOS

    serviceLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            openWhatsApp(link.dataset.message);

        });

    });


    // =====================================
    // FINALIZAÇÃO
    // =====================================

    console.log("Oficina 3D Piri: JavaScript carregado com sucesso!");

});
