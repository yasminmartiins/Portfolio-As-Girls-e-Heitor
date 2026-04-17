window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const membros = {
        heitor: { 
            func: "Banco de Dados",
            nome: "Heitor Balthazar", 
            desc: "Sou o Heitor, Desenvolvedor de 20 anos  e sou estudante de Desenvolvimento de Software Multiplataforma.", 
            foto: "./img/heitor.jpg",
            git: "https://github.com/HeitorBalthaz"
        },

        julya: {
            func: "Design (UX)",
            nome: "Julya Viana", 
            desc: "Eu sou a Julya, tenho 20 anos e já tenho uma formação em suporte e manutenção para informática. Gosto de ler e escutar música, tenho um pouco de conhecimento em Python e HTML e sou mais da parte criativa dos trabalhos. Um projeto em que estou trabalhando atualmente é o TechAdmin, que visa fornecer um serviço de chamados para periféricos de TI, no projeto atuo nas ideias e design de Front-End . Atualmente faço faculdade de Desenvolvimento de Software na fatec osasco.", 
            foto: "./img/julya.jpg",
            git: "https://github.com/julyaromeiro17"
        },

        sthephany: { 
            func: "Front-End",
            nome: "Sthephany Souza", 
            desc: "Olá! Eu me chamo Sthephany, tenho 20 anos e sou formada em Desenvolvimento de Sistemas e estou estudando Desenvolvimento de Software Multiplataforma na Fatec Osasco. Amo ouvir música, jogar, ler e, às vezes, tocar teclado. Atualmente estou trabalhando no TechAdmin, um projeto que visa fornecer um serviço de chamados para periféricos de TI e atualmente atuo na parte de desenvolvimento do front end e testes.", 
            foto: "./img/sthephany.jpg",
            git: "https://github.com/sthephany-souza"
        },

        yasmin: { 
            func: "Back-End",
            nome: "Yasmin Martins", 
            desc: "Sou a Yasmin, sou desenvolvedora e tenho 20 anos. Minha trajetória começou na ETEC de Barueri (Desenvolvimento de Sistemas) e hoje sigo me aperfeiçoando em Desenvolvimento de Software Multiplataforma na FATEC Osasco. Atualmente, trabalho no setor de transações financeiras, focada especificamente na infraestrutura de PIX. Tenho forte afinidade com C++ e experiência sólida no ecossistema Linux, ambiente que utilizo diariamente. Além disso, desenvolvi projetos relevantes como o TalkMe (TypeScript), uma rede social voltada para saúde mental, e o TechAdmin (Java/Spring Boot), um sistema de gestão de ativos e chamados.No back-end, transito entre SQL e SQLite, mas domino o MongoDB pela flexibilidade que oferece aos meus projetos. No front-end, possuo o conhecimento necessário para garantir a entrega de aplicações funcionais e completas.",
            foto: "./img/yasmin.jpg",
            git: "https://github.com/yasminmartiins"
        }
    };

    const membro = membros[id];
    if (membro) {
        document.getElementById("funcao").textContent = membro.func;
        document.getElementById("nome").textContent = membro.nome;
        document.getElementById("descricao").textContent = membro.desc;
        document.getElementById("imagem").src = membro.foto;
        
        const linkElement = document.getElementById("github");
        linkElement.href = membro.git;
        linkElement.innerHTML = `
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            <span>Acessar GitHub</span>`;
    } else {
        document.querySelector(".perfil-info").innerHTML = "<h2>Membro não encontrado</h2>";
    }
};   