(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const progress = $('#scrollProgress');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

  $('#year').textContent = new Date().getFullYear();

  const nav = $('.desktop-nav'), menu = $('#menuToggle');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='☰';
  }));

  $('#themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light');
    $('#themeToggle').textContent = document.body.classList.contains('light') ? '☀' : '◐';
  });

  const roles = ['LLM APPLICATIONS','RETRIEVAL SYSTEMS','AI AGENT WORKFLOWS','SOFTWARE ENGINEERING'];
  const roleEl = $('#typedRole');
  let roleIndex=0, charIndex=0, deleting=false;
  function typeRole(){
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { roleEl.textContent=roles[0]; return; }
    const word=roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    roleEl.textContent=word.slice(0,charIndex);
    let delay=deleting?38:75;
    if(!deleting && charIndex===word.length){deleting=true;delay=1400;}
    else if(deleting && charIndex===0){deleting=false;roleIndex=(roleIndex+1)%roles.length;delay=350;}
    setTimeout(typeRole,delay);
  }
  setTimeout(typeRole,500);

  document.querySelectorAll('.filter-chip').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(b=>b.classList.toggle('active',b===btn));
    const filter=btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card=>{
      card.hidden=filter!=='all' && card.dataset.category!==filter;
    });
  }));

  const projectInfo = {
    bhashai: {title:'BhashaAI', kicker:'01 / AI SYSTEM', description:'A local-first multilingual AI learning assistant built around retrieval-augmented generation and agent workflows. The project explores dense embeddings, BM25 retrieval, Reciprocal Rank Fusion, LangGraph routing and local inference with Ollama. It is designed to make learning support more grounded and accessible.', stack:['Python','Streamlit','RAG','BM25','Dense embeddings','RRF','LangGraph','Ollama','Evaluation']},
    movie: {title:'Movie Ticket Booking System', kicker:'02 / DESKTOP SOFTWARE', description:'A Java desktop application for browsing movies and managing show bookings. It includes a graphical interface, admin-side movie management and a MySQL-backed persistence layer. The project explores the connection between user interfaces, application logic and relational data.', stack:['Java','Java Swing','JDBC','MySQL','OOP','CRUD workflows']}
  };
  const dialog=$('#projectDialog');
  document.querySelectorAll('.project-details').forEach(btn=>btn.addEventListener('click',()=>{
    const data=projectInfo[btn.dataset.project];
    $('#dialogTitle').textContent=data.title;
    $('#dialogKicker').textContent=data.kicker;
    $('#dialogDescription').textContent=data.description;
    $('#dialogStack').replaceChildren(...data.stack.map(s=>{const el=document.createElement('span');el.textContent=s;return el;}));
    dialog.showModal();
  }));
  $('#dialogClose').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});

  const terminal=$('#terminalOutput'), input=$('#terminalCommand');
  const commands={
    help: 'Available commands: about, projects, skills, contact, clear',
    about: 'I am Gautham Sajeev — an AI developer who enjoys building practical intelligent systems.',
    projects: 'Featured: BhashaAI (local-first RAG learning assistant) · Movie Ticket Booking System (Java + MySQL).',
    skills: 'AI: LLMs, RAG, LangGraph, Ollama · Code: Python, Java, SQL, Bash, JavaScript · Tools: Streamlit, Git, MySQL, Linux.',
    contact: 'Reach out: replace hello@example.com with your preferred email address in index.html.'
  };
  function addLine(text, cls=''){
    const p=document.createElement('p'); if(cls)p.className=cls; p.textContent=text; terminal.appendChild(p); terminal.scrollTop=terminal.scrollHeight;
  }
  $('#terminalForm').addEventListener('submit',e=>{
    e.preventDefault(); const cmd=input.value.trim().toLowerCase(); if(!cmd)return;
    addLine('$ '+cmd);
    if(cmd==='clear'){terminal.replaceChildren();input.value='';return;}
    addLine(commands[cmd] || `Command not found: ${cmd}. Type "help" to see available commands.`,commands[cmd]?'':'term-muted');
    input.value='';
  });
  $('#terminalClear').addEventListener('click',()=>terminal.replaceChildren());

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    }),{threshold:.12});
    document.querySelectorAll('.about-section,.work-section,.skills-section,.contact-inner').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  }
})();