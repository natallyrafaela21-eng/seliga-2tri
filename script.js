window.addEventListener("DOMContentLoaded", () => {
    const secoes = document.querySelectorAll("section");
    const links = document.querySelectorAll(".menu-vertical a");

    // 1. Faz o conteúdo aparecer suavemente quando a página abre
    secoes.forEach(secao => {
        secao.style.opacity = "0";
        secao.style.transition = "opacity 0.6s";
        
        setTimeout(() => {
            secao.style.opacity = "1";
        }, 50);
    });

    // 2. Faz o conteúdo desaparecer suavemente ao clicar no menu antes de mudar de página
    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const destino = link.href;

            secoes.forEach(secao => {
                secao.style.opacity = "0";
            });

            setTimeout(() => {
                window.location.href = destino;
            }, 500);
        });
    });
});