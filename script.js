/* =============================================
     ÍCONES DECORATIVOS FLUTUANTES
  ============================================= */
  (function spawnDecoIcons() {
    const container = document.getElementById('decoIcons');
    // Emojis temáticos de redes sociais / câmera / coração
    const icons = ['📸', '✨', '💜', '🌸', '🔥', '💫', '🎨', '💖', '🌟', '📷'];
    const count = 14;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.classList.add('deco-icon');
      el.textContent = icons[Math.floor(Math.random() * icons.length)];

      // Posição horizontal aleatória
      el.style.left = Math.random() * 100 + 'vw';
      // Duração e delay aleatórios para variedade
      const duration = 12 + Math.random() * 18;
      const delay = -Math.random() * duration;
      el.style.animationDuration = duration + 's';
      el.style.animationDelay = delay + 's';
      el.style.fontSize = (1.2 + Math.random() * 1.4) + 'rem';

      container.appendChild(el);
    }
  })();

  /* =============================================
     TOGGLE MOSTRAR / OCULTAR SENHA
  ============================================= */
  const togglePass = document.getElementById('togglePass');
  const passInput  = document.getElementById('password');
  const eyeOpen    = document.getElementById('eyeOpen');
  const eyeClosed  = document.getElementById('eyeClosed');

  togglePass.addEventListener('click', function () {
    const isPassword = passInput.type === 'password';
    passInput.type = isPassword ? 'text' : 'password';
    eyeOpen.style.display   = isPassword ? 'none'  : '';
    eyeClosed.style.display = isPassword ? ''      : 'none';
  });

  /* =============================================
     FORMULÁRIO: SUBMIT → REDIRECIONAR
  ============================================= */
  const form    = document.getElementById('loginForm');
  const toast   = document.getElementById('toast');
  const btnLogin = document.getElementById('btnLogin');

  // URL de destino — altere aqui conforme necessário
  const REDIRECT_URL = 'https://www.instagram.com/santos_gbriel_o16.0/';

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Impede reload da página

    // Desabilita o botão para evitar duplo clique
    btnLogin.disabled = true;
    btnLogin.querySelector('span').textContent = 'Entrando...';

    // Exibe o toast animado
    toast.classList.add('show');

    // Aguarda 1.8s para o usuário ler a mensagem, depois redireciona
    setTimeout(function () {
      window.location.href = REDIRECT_URL;
    }, 1800);
  });