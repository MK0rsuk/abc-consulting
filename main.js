document.addEventListener('DOMContentLoaded', () => {
  const sendYmGoal = (goalName) => {
    if (!goalName) return;
    if (window.YM_COUNTER_ID && typeof window.ym === 'function') {
      window.ym(window.YM_COUNTER_ID, 'reachGoal', goalName);
    }
  };

  document.querySelectorAll('[data-ym-goal]').forEach((el) => {
    el.addEventListener('click', () => {
      sendYmGoal(el.dataset.ymGoal);
    });
  });

  // 1. Шапка при скролле и полноэкранное стильное меню
  const siteHeader = document.getElementById('siteHeader');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const megaPrimaryLinks = document.querySelectorAll('.mega-primary-link[data-menu-panel]');
  const megaSubpanels = document.querySelectorAll('.mega-subpanel');

  const activateMegaPanel = (panelId) => {
    if (!panelId) return;
    megaPrimaryLinks.forEach((item) => {
      item.classList.toggle('is-active', item.dataset.menuPanel === panelId);
    });
    megaSubpanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === panelId);
    });
  };

  megaPrimaryLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      activateMegaPanel(link.dataset.menuPanel);
    });
    link.addEventListener('focus', () => {
      activateMegaPanel(link.dataset.menuPanel);
    });
  });

  const toggleMobileMenu = (forceState) => {
    if (!mobileMenu || !burgerBtn) return;
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : !mobileMenu.classList.contains('is-open');

    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  }, { passive: true });

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => toggleMobileMenu());
    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', () => toggleMobileMenu(false));
    }
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });
  }

  // 2. Плавное появление элементов при прокрутке
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Аккордеон FAQ
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = document.getElementById(btn.getAttribute('aria-controls'));
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!isExpanded));
      item.classList.toggle('is-open', !isExpanded);
      if (answer) {
        answer.hidden = isExpanded;
      }
    });
  });

  // 4. Всплывающее модальное окно заявки
  const requestModal = document.getElementById('requestModal');
  const requestModalClose = document.getElementById('requestModalClose');
  const modalDoneBtn = document.getElementById('modalDoneBtn');
  const requestFormView = document.getElementById('requestFormView');
  const requestSuccessView = document.getElementById('requestSuccessView');
  const contactForm = document.getElementById('contactForm');
  const selectedServiceBanner = document.getElementById('selectedServiceBanner');
  const selectedServiceText = document.getElementById('selectedServiceText');
  const selectedServiceInput = document.getElementById('selectedServiceInput');
  const clearSelectedService = document.getElementById('clearSelectedService');
  const objectTypeSelect = document.getElementById('objectType');
  const modalSummary = document.getElementById('modalSummary');

  const setSelectedService = (serviceName) => {
    if (!selectedServiceInput || !selectedServiceText || !selectedServiceBanner) return;
    if (serviceName) {
      selectedServiceInput.value = serviceName;
      selectedServiceText.textContent = serviceName;
      selectedServiceBanner.hidden = false;
    } else {
      selectedServiceInput.value = '';
      selectedServiceText.textContent = '';
      selectedServiceBanner.hidden = true;
    }
  };

  const openRequestModal = ({ service = '', objectType = '' } = {}) => {
    if (mobileMenu && mobileMenu.classList.contains('is-open')) {
      toggleMobileMenu(false);
    }

    requestFormView.hidden = false;
    requestSuccessView.hidden = true;
    setSelectedService(service);

    if (objectType && objectTypeSelect) {
      const optionExists = Array.from(objectTypeSelect.options).some((opt) => opt.value === objectType);
      if (optionExists) {
        objectTypeSelect.value = objectType;
      }
    }

    requestModal.hidden = false;
    requestAnimationFrame(() => {
      requestModal.classList.add('is-open');
    });
    document.body.classList.add('no-scroll');

    const phoneInput = document.getElementById('clientPhone');
    if (phoneInput) {
      setTimeout(() => phoneInput.focus(), 120);
    }
  };

  const closeRequestModal = () => {
    if (!requestModal) return;
    requestModal.classList.remove('is-open');
    setTimeout(() => {
      requestModal.hidden = true;
      if (!mobileMenu || !mobileMenu.classList.contains('is-open')) {
        document.body.classList.remove('no-scroll');
      }
    }, 220);
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (trigger.tagName === 'A' && trigger.getAttribute('href')?.startsWith('mailto:')) {
        e.preventDefault();
      }
      openRequestModal({
        service: trigger.dataset.service || '',
        objectType: trigger.dataset.object || '',
      });
    });
  });

  if (clearSelectedService) {
    clearSelectedService.addEventListener('click', () => setSelectedService(''));
  }

  if (requestModalClose) {
    requestModalClose.addEventListener('click', closeRequestModal);
  }

  if (modalDoneBtn) {
    modalDoneBtn.addEventListener('click', closeRequestModal);
  }

  if (requestModal) {
    requestModal.addEventListener('click', (e) => {
      if (e.target === requestModal) {
        closeRequestModal();
      }
    });
  }

  // Валидация и отправка формы в модальном окне
  if (contactForm) {
    const nameInput = document.getElementById('clientName');
    const phoneInput = document.getElementById('clientPhone');
    const emailInput = document.getElementById('clientEmail');
    const consentCheck = document.getElementById('consentCheck');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');
    const consentError = document.getElementById('consentError');

    const clearErrors = () => {
      [phoneInput, emailInput].forEach((el) => el && el.classList.remove('is-invalid'));
      [phoneError, emailError, consentError].forEach((el) => {
        if (el) el.textContent = '';
      });
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      let isValid = true;
      const phoneDigits = phoneInput.value.replace(/\D/g, '');
      const emailVal = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (phoneDigits.length < 10) {
        phoneInput.classList.add('is-invalid');
        phoneError.textContent = 'Введите корректный номер телефона';
        isValid = false;
      }

      if (!emailPattern.test(emailVal)) {
        emailInput.classList.add('is-invalid');
        emailError.textContent = 'Введите корректный адрес электронной почты';
        isValid = false;
      }

      if (!consentCheck.checked) {
        consentError.textContent = 'Необходимо согласие с Политикой конфиденциальности';
        isValid = false;
      }

      if (!isValid) return;

      sendYmGoal('lead_submitted');

      const serviceVal = selectedServiceInput.value;
      const nameVal = nameInput.value.trim();
      const objectVal = objectTypeSelect ? objectTypeSelect.value : '';

      modalSummary.innerHTML = `
        ${serviceVal ? `<div><strong>Услуга:</strong> ${serviceVal}</div>` : ''}
        ${nameVal ? `<div><strong>Имя:</strong> ${nameVal}</div>` : ''}
        <div><strong>Телефон:</strong> ${phoneInput.value.trim()}</div>
        <div><strong>E-mail:</strong> ${emailVal}</div>
        ${objectVal ? `<div><strong>Направление / объект:</strong> ${objectVal}</div>` : ''}
      `;

      requestFormView.hidden = true;
      requestSuccessView.hidden = false;
      contactForm.reset();
      setSelectedService('');
    });
  }

  // 5. Всплывающий чат с менеджером
  const chatWindow = document.getElementById('chatWindow');
  const chatToggleBtn = document.getElementById('chatToggleBtn');
  const chatMinimizeBtn = document.getElementById('chatMinimizeBtn');
  const chatGreeting = document.getElementById('chatGreeting');
  const chatGreetingClose = document.getElementById('chatGreetingClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatBadge = document.getElementById('chatBadge');
  const chatQuickReplies = document.getElementById('chatQuickReplies');

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const openChat = () => {
    if (!chatWindow || !chatToggleBtn) return;
    if (chatGreeting) chatGreeting.hidden = true;
    chatWindow.hidden = false;
    chatToggleBtn.setAttribute('aria-expanded', 'true');
    if (chatBadge) chatBadge.classList.add('is-hidden');
    sendYmGoal('chat_opened');
    setTimeout(() => chatInput && chatInput.focus(), 100);
  };

  const closeChat = () => {
    if (!chatWindow || !chatToggleBtn) return;
    chatWindow.hidden = true;
    chatToggleBtn.setAttribute('aria-expanded', 'false');
  };

  setTimeout(() => {
    if (chatGreeting && chatWindow && chatWindow.hidden && !sessionStorage.getItem('chatGreetingDismissed')) {
      chatGreeting.hidden = false;
    }
  }, 3500);

  if (chatToggleBtn) {
    chatToggleBtn.addEventListener('click', () => {
      if (chatWindow.hidden) {
        openChat();
      } else {
        closeChat();
      }
    });
  }

  if (chatMinimizeBtn) {
    chatMinimizeBtn.addEventListener('click', closeChat);
  }

  if (chatGreetingClose) {
    chatGreetingClose.addEventListener('click', (e) => {
      e.stopPropagation();
      chatGreeting.hidden = true;
      sessionStorage.setItem('chatGreetingDismissed', '1');
    });
  }

  if (chatGreeting) {
    chatGreeting.addEventListener('click', openChat);
    chatGreeting.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openChat();
      }
    });
  }

  const appendMessage = (text, sender = 'bot') => {
    if (!chatMessages) return;
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg chat-msg-${sender}`;
    msgEl.innerHTML = `<p>${text}</p><span class="chat-msg-time">${getCurrentTime()}</span>`;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const getBotReply = (userText) => {
    const lower = userText.toLowerCase();
    if (lower.includes('стоим') || lower.includes('цен')) {
      return 'Стоимость зависит от типа объекта, объёма документов и задач по согласованию. Позвоните по номеру +7 (908) 140-33-90 или оставьте заявку — рассчитаем индивидуально.';
    }
    if (lower.includes('срок') || lower.includes('этап')) {
      return 'Мы работаем по всей России с 2018 года и сопровождаем процесс от анализа и подготовки документов до согласования. Точные сроки подскажем под ваш объект.';
    }
    return 'Принято! Вы можете оставить заявку во всплывающем окне или написать нам на inkot.abc@yandex.ru / позвонить по телефону +7 (908) 140-33-90.';
  };

  const handleUserMessage = (text) => {
    const cleanText = text.trim();
    if (!cleanText || !chatInput) return;

    appendMessage(cleanText, 'user');
    chatInput.value = '';
    sendYmGoal('chat_message_sent');

    setTimeout(() => {
      appendMessage(getBotReply(cleanText), 'bot');
    }, 550);
  };

  if (chatQuickReplies) {
    chatQuickReplies.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-chip');
      if (chip && chip.dataset.reply) {
        handleUserMessage(chip.dataset.reply);
      }
    });
  }

  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleUserMessage(chatInput.value);
    });
  }

  // Закрытие по Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (requestModal && !requestModal.hidden) closeRequestModal();
      if (chatWindow && !chatWindow.hidden) closeChat();
      if (mobileMenu && mobileMenu.classList.contains('is-open')) toggleMobileMenu(false);
    }
  });
});