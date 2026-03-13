  /* ─── MEMBROS DATA ───────────────────────────────────────────────
     Para adicionar a foto de um membro, preencha o campo "foto" com
     o caminho relativo ou URL da imagem. Exemplos:
       foto: "fotos/ana-luiza.jpg"
       foto: "https://meusite.com/fotos/ana.png"
     Deixe foto: "" para exibir o placeholder de silhueta.
  ─────────────────────────────────────────────────────────────── */
  const membros = [
    { nome: "Fabine Dutra",       cargo: "Presidenta",            desc: "Representa o Grêmio, coordena as ações gerais e supervisiona os setores.",        foto: "img/fabinePerfil.png" },
    { nome: "Isis Santos",   cargo: "Vice-Presidente",       desc: "Ajuda o presidente nas decisões e acompanha os projetos do Grêmio.",        foto: "img/isisPerfil.png" },
    { nome: "Luisa Moretto",    cargo: "Vice-Presidente",      desc: "Apoia a organização do Grêmio e colabora com os projetos e atividades.",             foto: "img/luisaPerfil.png" },
    { nome: "Manuela",    cargo: "Secretária",            desc: "Organiza documentos, registra o que acontece nas reuniões e mantém tudo anotado.",         foto: "" },
    { nome: "Isabela",    cargo: "Secretária",       desc: "Ajuda na organização dos documentos e no registro das reuniões.",           foto: "" },
    { nome: "João Pedro",     cargo: "Tesoureiro",      desc: "Cuida do dinheiro do Grêmio, organizando entradas, gastos e prestando contas.",         foto: "" },
    { nome: "Mateus",   cargo: "Dir. de Comunicação",   desc: "Ajuda a informar os alunos sobre projetos, eventos e novidades do Grêmio.",              foto: "img/mateusPerfil.png" },
    { nome: "Gabriela",   cargo: "Auxiliar de Comunicação",   desc: "Ajuda a divulgar informações e manter os alunos informados sobre o Grêmio.",              foto: "" },
    { nome: "Artur Roldão",   cargo: "Dir. Esportivo",      desc: "Organiza atividades e eventos esportivos para incentivar a participação dos alunos.",     foto: "img/trezyPerfil.png" },
    { nome: "Isabela",   cargo: "Dir. Cultural", desc: "Ajuda a criar e organizar projetos, eventos culturais e outras atividades para os estudantes.",                  foto: "" },
    { nome: "Maria Eduarda",    cargo: "Auxiliar Esportivo",    desc: "Ajuda na organização das atividades esportivas e no apoio durante os eventos.",               foto: "" },
    { nome: "Laura",   cargo: "Gestora de Redes Sociais",  desc: "Cuida das redes sociais do Grêmio e publica conteúdos para manter os alunos informados.",                   foto: "img/lauraPerfil.png" },
    { nome: "Rebeca", cargo: "Gestora de Marketing",  desc: "Ajuda a divulgar os projetos do Grêmio e pensar em formas de engajar mais alunos.",            foto: "img/rebecaPerfil.png" },
    { nome: "Sarah",    cargo: "Auxiliar de Marketing",  desc: "Ajuda na criação de materiais e na divulgação das ações e eventos.",           foto: "" },
    { nome: "Nathaniel",     cargo: "Auxiliar de Projetos",  desc: "Ajuda a organizar e colocar em prática os projetos e atividades do Grêmio.",            foto: "img/nathanielPerfil.png" },
    { nome: "Carol Ramalho",cargo: "Madrinha",  desc: "Voz dos formandos da escola.Ex-alunos que apoiam e orientam o Grêmio, compartilhando experiências e ajudando nos projetos.",        foto: "img/carolPerfil.png" },
    { nome: "Bernardo Mariante",   cargo: "Padrinho",  desc: "Defende os interesses do terceiro ano.Ex-alunos que apoiam e orientam o Grêmio, compartilhando experiências e ajudando nos projetos.",       foto: "img/mariantePerfil.png" },
    { nome: "Manuela Fritsch",   cargo: "Madrinha",     desc: "Ex-alunos que apoiam e orientam o Grêmio, compartilhando experiências e ajudando nos projetos.",           foto: "img/manuPerfil.png" },
    { nome: "Lorenzo Poletto",    cargo: "Padrinho",       desc: "Ex-alunos que apoiam e orientam o Grêmio, compartilhando experiências e ajudando nos projetos.",       foto: "img/lorenzoPerfil.png" },
  ];

  const grid = document.querySelector('.membros-grid');
  membros.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'membro-card reveal';
    card.style.transitionDelay = `${(i % 6) * 0.06}s`;
    const avatarHTML = m.foto
      ? `<img src="${m.foto}" alt="Foto de ${m.nome}"/>`
      : `<div class="avatar-placeholder">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
             <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
           </svg>
         </div>`;

    card.innerHTML = `
      <div class="membro-avatar">${avatarHTML}</div>
      <div class="membro-nome">${m.nome}</div>
      <div class="membro-cargo">${m.cargo}</div>
      <div class="membro-desc">${m.desc}</div>
    `;
    grid.appendChild(card);
  });

  /* ─── SCROLL REVEAL ─── */
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ─── MOBILE MENU ─── */
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }

  /* ─── FORMULÁRIO ─── */
  function enviarSugestao() {
    const sugestao = document.getElementById('sugestao').value.trim();
    if (!sugestao) {
      document.getElementById('sugestao').focus();
      document.getElementById('sugestao').style.borderColor = '#ff4444';
      setTimeout(() => document.getElementById('sugestao').style.borderColor = '', 2000);
      return;
    }
    document.getElementById('formContent').style.display = 'none';
    document.getElementById('successMsg').classList.add('show');
  }

  /* ─── NAV SCROLL ─── */
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 60) {
      nav.style.padding = '12px 40px';
    } else {
      nav.style.padding = '18px 40px';
    }
  });

  /* Re-observe dynamically added cards */
  setTimeout(() => {
    document.querySelectorAll('.membro-card.reveal').forEach(el => observer.observe(el));
  }, 100);