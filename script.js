
document.addEventListener("DOMContentLoaded", function () {

    // Desplazamiento suave entre las secciones
    document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {

        enlace.addEventListener("click", function (evento) {

            const destino = document.querySelector(
                enlace.getAttribute("href")
            );

            if (destino) {
                evento.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });

    });

});
