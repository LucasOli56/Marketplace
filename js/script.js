/* ============================================
   ELETRO STORE - JAVASCRIPT PRINCIPAL
   ============================================ */

// ============================================
// CONFIGURAÇÕES GLOBAIS
// ============================================

const config = {
  apiUrl: 'https://api.eletrostore.com',
  currency: 'BRL',
  currencySymbol: 'R$'
};

// ============================================
// NAVBAR MOBILE
// ============================================

function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const searchToggle = document.querySelector('[data-search-toggle]');
  const searchBox = document.querySelector('.search-box');

  // Toggle menu mobile
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Fechar menu ao clicar em link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navMenu?.classList.remove('active');
    });
  });

  // Toggle search box
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      searchBox.classList.toggle('active');
      if (searchBox.classList.contains('active')) {
        searchBox.querySelector('input').focus();
      }
    });
  }

  // Busca ao pressionar Enter
  const searchInput = document.querySelector('.search-box input');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
          window.location.href = `/produtos.html?busca=${encodeURIComponent(query)}`;
        }
      }
    });
  }

  // Dropdown menus
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    if (toggle && window.innerWidth <= 768) {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.toggle('active');
      });
    }
  });
}

// ============================================
// FORMATAÇÃO DE MOEDA
// ============================================

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: config.currency
  }).format(value);
}

// ============================================
// ANIMAÇÕES AO SCROLL
// ============================================

function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const animation = entry.target.dataset.animate;
        entry.target.classList.add(`animate-${animation}`);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  elements.forEach(el => observer.observe(el));
}

// ============================================
// NOTIFICAÇÕES
// ============================================

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    max-width: 400px;
    z-index: 9999;
    animation: slideInLeft 0.3s ease-out;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// ============================================
// CARREGAMENTO E CACHE
// ============================================

const cache = {
  data: {},
  set(key, value, ttl = 3600000) { // 1 hora por padrão
    this.data[key] = {
      value,
      expires: Date.now() + ttl
    };
  },
  get(key) {
    const item = this.data[key];
    if (!item) return null;
    if (Date.now() > item.expires) {
      delete this.data[key];
      return null;
    }
    return item.value;
  },
  clear() {
    this.data = {};
  }
};

// ============================================
// REQUISIÇÕES HTTP
// ============================================

async function fetchData(endpoint, options = {}) {
  const url = `${config.apiUrl}${endpoint}`;
  const cacheKey = `${endpoint}_${JSON.stringify(options)}`;

  // Verificar cache
  const cached = cache.get(cacheKey);
  if (cached && !options.noCache) {
    return cached;
  }

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    cache.set(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Erro ao buscar dados:', error);
    throw error;
  }
}

// ============================================
// VALIDAÇÕES
// ============================================

const validators = {
  email: (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },
  phone: (phone) => {
    const regex = /^[\d\s\-\(\)]+$/;
    return regex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  },
  cpf: (cpf) => {
    const numbers = cpf.replace(/\D/g, '');
    if (numbers.length !== 11) return false;
    
    let sum = 0;
    let remainder;
    
    for (let i = 1; i <= 9; i++) {
      sum += parseInt(numbers.substring(i - 1, i)) * (11 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(numbers.substring(9, 10))) return false;
    
    sum = 0;
    for (let i = 1; i <= 10; i++) {
      sum += parseInt(numbers.substring(i - 1, i)) * (12 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(numbers.substring(10, 11))) return false;
    
    return true;
  },
  password: (password) => {
    // Mínimo 8 caracteres, 1 maiúscula, 1 minúscula, 1 número
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
  },
  required: (value) => {
    return value && value.toString().trim() !== '';
  }
};

// ============================================
// FORMULÁRIOS
// ============================================

function initFormValidation(formSelector) {
  const forms = document.querySelectorAll(formSelector);

  forms.forEach(form => {
    const inputs = form.querySelectorAll('[data-validate]');

    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        validateInput(input);
      });

      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateInput(input);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      inputs.forEach(input => {
        if (!validateInput(input)) {
          isValid = false;
        }
      });

      if (isValid) {
        handleFormSubmit(form);
      }
    });
  });
}

function validateInput(input) {
  const rules = input.dataset.validate.split(',');
  let isValid = true;
  let errorMessage = '';

  for (let rule of rules) {
    rule = rule.trim();

    if (rule === 'required') {
      if (!validators.required(input.value)) {
        isValid = false;
        errorMessage = 'Este campo é obrigatório';
        break;
      }
    } else if (rule === 'email') {
      if (input.value && !validators.email(input.value)) {
        isValid = false;
        errorMessage = 'Email inválido';
        break;
      }
    } else if (rule === 'phone') {
      if (input.value && !validators.phone(input.value)) {
        isValid = false;
        errorMessage = 'Telefone inválido';
        break;
      }
    } else if (rule === 'cpf') {
      if (input.value && !validators.cpf(input.value)) {
        isValid = false;
        errorMessage = 'CPF inválido';
        break;
      }
    } else if (rule === 'password') {
      if (input.value && !validators.password(input.value)) {
        isValid = false;
        errorMessage = 'Senha deve ter 8+ caracteres, 1 maiúscula, 1 minúscula e 1 número';
        break;
      }
    }
  }

  const formGroup = input.closest('.form-group');
  const errorEl = formGroup?.querySelector('.form-error');

  if (isValid) {
    input.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
  } else {
    input.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = errorMessage;
  }

  return isValid;
}

function handleFormSubmit(form) {
  console.log('Formulário enviado:', new FormData(form));
  showNotification('Formulário enviado com sucesso!', 'success');
}

// ============================================
// LOCAL STORAGE
// ============================================

const storage = {
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
    }
  },
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Erro ao recuperar do localStorage:', error);
      return null;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Erro ao remover do localStorage:', error);
    }
  },
  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Erro ao limpar localStorage:', error);
    }
  }
};

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initFormValidation('form');

  // Definir página ativa na navbar
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

// Listener para redimensionamento da janela
window.addEventListener('resize', () => {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (window.innerWidth > 768) {
    hamburger?.classList.remove('active');
    navMenu?.classList.remove('active');
  }
});
