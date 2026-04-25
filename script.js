// ===== HEADER SCROLL =====
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ===== MOBILE NAV =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navOverlay = document.querySelector('.nav-overlay');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      if (navOverlay) navOverlay.classList.remove('active');
    });
  });
  if (navOverlay) {
    navOverlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      navOverlay.classList.remove('active');
    });
  }
}

// ===== ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}
window.addEventListener('scroll', updateActiveNav);

// ===== FADE-IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
fadeEls.forEach(el => fadeObserver.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}
const statsSection = document.querySelector('.stats-row');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      statsObserver.unobserve(statsSection);
    }
  }, { threshold: 0.5 });
  statsObserver.observe(statsSection);
}

// ===== CAROUSEL =====
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.carousel-dot');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
let currentSlide = 0;
let autoPlay;

function goToSlide(index) {
  if (slides.length === 0) return;
  currentSlide = ((index % slides.length) + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function startAutoPlay() {
  autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function stopAutoPlay() {
  clearInterval(autoPlay);
}

if (track && slides.length > 0) {
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); goToSlide(currentSlide - 1); startAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoPlay(); goToSlide(currentSlide + 1); startAutoPlay(); });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { stopAutoPlay(); goToSlide(i); startAutoPlay(); });
  });
  const wrapper = document.querySelector('.carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', startAutoPlay);
  }
  startAutoPlay();
}

// ===== TOUCH SWIPE FOR CAROUSEL =====
let touchStartX = 0;
const carouselWrapper = document.querySelector('.carousel-wrapper');
if (carouselWrapper) {
  carouselWrapper.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  carouselWrapper.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      stopAutoPlay();
      goToSlide(currentSlide + (diff > 0 ? 1 : -1));
      startAutoPlay();
    }
  }, { passive: true });
}

// ===== FORM VALIDATION =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    const fields = [
      { id: 'name', msg: 'Por favor, insira seu nome.' },
      { id: 'email', msg: 'Por favor, insira um e-mail válido.', validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: 'phone', msg: 'Por favor, insira seu telefone.' },
      { id: 'subject', msg: 'Por favor, selecione um assunto.' },
      { id: 'message', msg: 'Por favor, escreva sua mensagem.' }
    ];
    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const error = document.getElementById(f.id + 'Error');
      if (!input) return;
      const val = input.value.trim();
      const isValid = f.validate ? f.validate(val) : val.length > 0;
      if (!isValid) {
        valid = false;
        input.classList.add('error');
        if (error) { error.textContent = f.msg; error.style.display = 'block'; }
      } else {
        input.classList.remove('error');
        if (error) error.style.display = 'none';
      }
    });
    if (valid) {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();
      const body = `Nome: ${name}%0D%0AE-mail: ${email}%0D%0ATelefone: ${phone}%0D%0AAssunto: ${subject}%0D%0A%0D%0AMensagem:%0D%0A${encodeURIComponent(message)}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=iandp1331@gmail.com&su=${encodeURIComponent(subject)}&body=${body}`;
      
      // Abre o Gmail no navegador (nova aba)
      window.open(gmailUrl, '_blank');
      
      // Exibe mensagem de sucesso no site
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) {
        successMsg.style.display = 'block';
        contactForm.reset(); // Limpa o formulário
        
        // Esconde a mensagem após 10 segundos
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 10000);
      }
    }
  });
}

// ===== PHONE MASK =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    else if (v.length > 0) v = `(${v}`;
    this.value = v;
  });
}

// ===== SITE CHAT WIDGET LOGIC =====
document.addEventListener("DOMContentLoaded", () => {
  const chatFab = document.getElementById('chatFab');
  const chatWidget = document.getElementById('chatWidget');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatName = document.getElementById('chatName');
  const chatAvatar = document.getElementById('chatAvatar');

  if(!chatFab) return;

  let chatState = 0;
  let chatOpen = false;

  const toggleChat = () => {
    chatOpen = !chatOpen;
    if(chatOpen) {
      chatWidget.classList.add('open');
      if(chatState === 0) {
        initChat();
      }
    } else {
      chatWidget.classList.remove('open');
    }
  };

  chatFab.addEventListener('click', toggleChat);
  chatClose.addEventListener('click', toggleChat);

  const scrollToBottom = () => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const addMessage = (text, sender, personaName = '') => {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    if(sender === 'bot' && personaName) {
      bubble.innerHTML = `<strong>${personaName}:</strong><br>${text.replace(/\n/g, '<br>')}`;
    } else {
      bubble.innerHTML = text.replace(/\n/g, '<br>');
    }
    chatMessages.appendChild(bubble);
    scrollToBottom();
  };

  const showTyping = () => {
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typingIndicator';
    typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    chatMessages.appendChild(typing);
    scrollToBottom();
  };

  const removeTyping = () => {
    const typing = document.getElementById('typingIndicator');
    if(typing) typing.remove();
  };

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const setPersona = (name, initial) => {
    chatName.textContent = name;
    chatAvatar.textContent = initial;
  };

  const botReply = async (text, personaName, delayMs = 1500) => {
    showTyping();
    await delay(delayMs);
    removeTyping();
    addMessage(text, 'bot', personaName);
  };

  const initChat = async () => {
    chatState = 1;
    setPersona("Carlos Mendes", "C");
    await botReply("Olá! Sou o Carlos Mendes, consultor da Monteiro & Associados. Atuamos nas áreas Cível, Penal, Trabalhista, Empresarial, Família e Consumidor.\n\nComo podemos te ajudar hoje? Por favor, descreva brevemente a sua situação.", "Carlos");
  };

  const handleUserInput = async () => {
    const text = chatInput.value.trim();
    if(!text) return;
    
    addMessage(text, 'user');
    chatInput.value = '';

    if(chatState === 1) {
      chatState = 2;
      setPersona("Carlos Mendes", "C");
      await botReply("Agradeço por compartilhar essas informações preliminares. É fundamental tratarmos o seu caso com o rigor técnico que ele exige.", "Carlos", 1500);
      await botReply("Vou transferir a nossa conversa agora mesmo para a nossa advogada especialista, a Juliana Castro, para que ela possa aprofundar os detalhes com você.", "Carlos", 2000);
      
      await delay(1500);
      setPersona("Juliana Castro", "J");
      
      await botReply("Olá! Aqui é a Juliana Castro. Já tive a oportunidade de ler o resumo que você passou para o Carlos.", "Juliana", 2000);
      await botReply("Compreendo a complexidade do seu cenário. Nossa equipe tem vasta experiência e jurisprudência consolidada lidando com questões exatamente como essa, e estamos prontos para atuar na proteção dos seus interesses.\n\nPara que possamos realizar uma análise estratégica e formular um parecer inicial sólido, preciso de mais alguns detalhes do que aconteceu. Você poderia me contar um pouco mais?", "Juliana", 3500);
    } 
    else if(chatState === 2) {
      chatState = 3;
      await botReply("Perfeitamente. Já registrei esses detalhes adicionais nos autos virtuais do seu atendimento, mantendo nosso estrito padrão de sigilo profissional.", "Juliana", 2500);
      await botReply("Para que possamos agendar uma consulta formal (presencial ou por videochamada) e discutir as melhores medidas legais a serem tomadas, por favor, me informe o seu nome completo e o melhor número de telefone (com DDD) para contato.", "Juliana", 3000);
    }
    else if(chatState === 3) {
      chatState = 4;
      await botReply("Tudo certo! Seus dados foram validados em nosso sistema.", "Juliana", 1500);
      await botReply("Seu atendimento foi elevado à categoria de prioridade. Um de nossos advogados seniores entrará em contato com você o mais breve possível no número informado.\n\nA Monteiro & Associados agradece imensamente a confiança depositada. Estamos à disposição. Tenha um excelente dia!", "Juliana", 3000);
    }
  };

  chatSend.addEventListener('click', handleUserInput);
  chatInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') handleUserInput();
  });

  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const activeItem = document.querySelector('.faq-item.active');
      if (activeItem && activeItem !== item) {
        activeItem.classList.remove('active');
      }
      item.classList.toggle('active');
    });
  });

  // ===== SCROLL REVEAL ANIMATION =====
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  revealElements.forEach(el => revealObserver.observe(el));
});


