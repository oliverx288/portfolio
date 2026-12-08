/* Portfolio Irene Oliver — idioma, menú móvil y capturas de TriPage */

(function () {

    /* ---------- TEXTOS ES / EN ---------- */
    const textos = {
        es: {
            navInicio: "Inicio",
            navProyectos: "Proyectos",
            navContacto: "Contacto",
            lema1: "Técnica de ciberseguridad",
            lema2: "y DevOps. Cloud, CI/CD y",
            lema3: "seguridad desde Barcelona.",
            verProyectos: "Ver proyectos",
            miniTexto: "TriPage: entrena el<br>triaje Manchester",
            proy1: "Mis",
            proy2: "últimos",
            proy3: "proyectos",
            tripageDesc: "Simulador de triaje clínico con el protocolo Manchester. 50 casos, en validación con la UPF.",
            verProyecto: "Ver proyecto",
            aempsTitulo: "Proyecto AEMPS",
            aempsDesc: "Consulta de problemas de suministro de medicamentos con datos de la API CIMA. Auditoría de seguridad incluida.",
            enDesarrollo: "En desarrollo",
            proximamente: "Próximamente",
            pipelineDesc: "Pipeline de CI/CD con contenedores y análisis de seguridad automático.",
            enPreparacion: "En preparación",
            grupoDevops: "Cloud y DevOps",
            grupoDesarrollo: "Desarrollo",
            grupoCert: "Certificaciones",
            hablemos: "Hablemos"
        },
        en: {
            navInicio: "Home",
            navProyectos: "Projects",
            navContacto: "Contact",
            lema1: "Cybersecurity & DevOps",
            lema2: "technician. Cloud, CI/CD and",
            lema3: "security from Barcelona.",
            verProyectos: "See projects",
            miniTexto: "TriPage: practise<br>Manchester triage",
            proy1: "My",
            proy2: "latest",
            proy3: "projects",
            tripageDesc: "Clinical triage simulator based on the Manchester protocol. 50 cases, being validated with UPF.",
            verProyecto: "View project",
            aempsTitulo: "AEMPS Project",
            aempsDesc: "Lookup of medicine supply problems using data from the CIMA API. Includes a security audit.",
            enDesarrollo: "In development",
            proximamente: "Coming soon",
            pipelineDesc: "CI/CD pipeline with containers and automated security scanning.",
            enPreparacion: "In progress",
            grupoDevops: "Cloud & DevOps",
            grupoDesarrollo: "Development",
            grupoCert: "Certifications",
            hablemos: "Let's talk"
        }
    };

    function cambiarIdioma(idioma) {
        document.documentElement.lang = idioma;

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            el.textContent = textos[idioma][el.dataset.i18n];
        });
        /* Textos con <br>: vienen de este archivo, no del usuario */
        document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
            el.innerHTML = textos[idioma][el.dataset.i18nHtml];
        });

        document.querySelectorAll(".idioma button").forEach(function (boton) {
            const activo = boton.dataset.idioma === idioma;
            boton.classList.toggle("activo", activo);
            boton.setAttribute("aria-pressed", activo);
        });
    }

    document.querySelectorAll(".idioma button").forEach(function (boton) {
        boton.addEventListener("click", function () {
            cambiarIdioma(boton.dataset.idioma);
        });
    });

    /* ---------- MENÚ MÓVIL ---------- */
    const hamburguesa = document.getElementById("hamburguesa");
    const menu = document.getElementById("menu-movil");

    function cerrarMenu() {
        menu.classList.remove("abierto");
        hamburguesa.setAttribute("aria-expanded", "false");
    }

    hamburguesa.addEventListener("click", function () {
        const abierto = menu.classList.toggle("abierto");
        hamburguesa.setAttribute("aria-expanded", abierto);
    });

    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", cerrarMenu);
    });

    document.addEventListener("click", function (e) {
        if (!menu.contains(e.target) && !hamburguesa.contains(e.target)) cerrarMenu();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("abierto")) {
            cerrarMenu();
            hamburguesa.focus();
        }
    });

    /* ---------- CAPTURAS DE TRIPAGE ---------- */
    const capturas = ["tripage-screen1.webp", "tripage-screen2.webp", "tripage-screen3.webp"];
    const imagen = document.getElementById("tarjeta-mini-img");
    const barras = document.querySelectorAll("#barras .barra");
    const sinAnimaciones = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let actual = 0;
    let temporizador = null;

    function mostrarCaptura(i) {
        actual = i;
        imagen.src = capturas[i];
        barras.forEach(function (barra, j) {
            barra.classList.toggle("activa", j === i);
        });
    }

    function siguiente() {
        mostrarCaptura((actual + 1) % capturas.length);
    }

    function arrancar() {
        if (sinAnimaciones) return;
        clearInterval(temporizador);
        temporizador = setInterval(siguiente, 4000);
    }

    barras.forEach(function (barra, i) {
        barra.addEventListener("click", function () {
            mostrarCaptura(i);
            arrancar();
        });
    });

    arrancar();

})();
