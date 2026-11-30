document.addEventListener("DOMContentLoaded", () => {
  // Текущий год в подвале
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Липкая шапка при прокрутке
  const siteHeader = document.getElementById("siteHeader");
  const updateHeaderState = () => {
    if (!siteHeader) return;
    if (window.scrollY > 24) {
      siteHeader.classList.add("is-scrolled");
    } else {
      siteHeader.classList.remove("is-scrolled");
    }
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Полноэкранное меню
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuCloseBtn = document.getElementById("menuCloseBtn");

  const openMenu = () => {
    if (!mobileMenu || !burgerBtn) return;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    burgerBtn.classList.add("is-active");
    burgerBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  };

  const closeMenu = () => {
    if (!mobileMenu || !burgerBtn) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    burgerBtn.classList.remove("is-active");
    burgerBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  if (burgerBtn) {
    burgerBtn.addEventListener("click", () => {
      if (mobileMenu && mobileMenu.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", closeMenu);
  }

  // Переключение вкладок в полноэкранном меню
  const megaTriggers = document.querySelectorAll("[data-mega-target]");
  const megaPanels = document.querySelectorAll("[data-mega-panel]");

  const activateMegaTab = (targetKey) => {
    megaTriggers.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.megaTarget === targetKey);
    });
    megaPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.megaPanel === targetKey);
    });
  };

  megaTriggers.forEach((trigger) => {
    trigger.addEventListener("mouseenter", () => {
      if (trigger.dataset.megaTarget) {
        activateMegaTab(trigger.dataset.megaTarget);
      }
    });
    trigger.addEventListener("focus", () => {
      if (trigger.dataset.megaTarget) {
        activateMegaTab(trigger.dataset.megaTarget);
      }
    });
  });

  // Закрытие меню при клике по ссылкам навигации внутри него
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });
  }

  // Модальное окно заявки
  const orderModal = document.getElementById("orderModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTitle = document.getElementById("modalTitle");
  const leadSourceInput = document.getElementById("leadSource");
  const clientServiceSelect = document.getElementById("clientService");
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");

  const selectMatchingService = (sourceText) => {
    if (!clientServiceSelect || !sourceText) return;
    const lower = sourceText.toLowerCase();

    if (lower.includes("обучен")) {
      clientServiceSelect.value = "Выездное обучение персонала на объекте";
    } else if (lower.includes("го") || lower.includes("чс") || lower.includes("мчс")) {
      clientServiceSelect.value = "Разработка документации по ГО и ЧС";
    } else if (lower.includes("категор") || lower.includes("обследован")) {
      clientServiceSelect.value = "Категорирование и обследование";
    } else if (lower.includes("согласован")) {
      clientServiceSelect.value = "Сопровождение согласования в госорганах";
    } else if (lower.includes("паспорт") || lower.includes("атз")) {
      clientServiceSelect.value = "Паспорт безопасности объекта";
    }
  };

  const openModal = (sourceLabel = "Заявка с сайта") => {
    if (!orderModal) return;
    closeMenu();

    if (leadSourceInput) {
      leadSourceInput.value = sourceLabel;
    }
    if (modalTitle) {
      modalTitle.textContent =
        sourceLabel.includes("обучен") || sourceLabel.includes("Обучен")
          ? "Заказать выездное обучение"
          : "Заказать расчёт стоимости";
    }
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }

    selectMatchingService(sourceLabel);

    orderModal.classList.add("is-open");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const nameInput = document.getElementById("clientName");
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 60);
    }
  };

  const closeModal = () => {
    if (!orderModal) return;
    orderModal.classList.remove("is-open");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  // Делегирование кликов для всех кнопок открытия модального окна (работает для любых кнопок на странице)
  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-open-modal]");
    if (openTrigger) {
      event.preventDefault();
      const source = openTrigger.getAttribute("data-open-modal") || openTrigger.textContent.trim();
      openModal(source);
      return;
    }

    const presetTrigger = event.target.closest("[data-service-preset]");
    if (presetTrigger) {
      const preset = presetTrigger.getAttribute("data-service-preset");
      if (clientServiceSelect && preset) {
        clientServiceSelect.value = preset;
      }
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (orderModal) {
    orderModal.addEventListener("click", (event) => {
      if (event.target === orderModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (orderModal && orderModal.classList.contains("is-open")) {
        closeModal();
      }
      if (mobileMenu && mobileMenu.classList.contains("is-open")) {
        closeMenu();
      }
    }
  });

  // Маска телефона
  const phoneInput = document.getElementById("clientPhone");
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      let digits = phoneInput.value.replace(/\D/g, "");
      if (!digits) {
        phoneInput.value = "";
        return;
      }
      if (digits[0] === "8") {
        digits = "7" + digits.slice(1);
      } else if (digits[0] !== "7") {
        digits = "7" + digits;
      }
      digits = digits.slice(0, 11);

      let formatted = "+7";
      if (digits.length > 1) formatted += " (" + digits.slice(1, 4);
      if (digits.length >= 4) formatted += ")";
      if (digits.length > 4) formatted += " " + digits.slice(4, 7);
      if (digits.length > 7) formatted += "-" + digits.slice(7, 9);
      if (digits.length > 9) formatted += "-" + digits.slice(9, 11);

      phoneInput.value = formatted;
    });
  }

  // Валидация и отправка формы
  if (leadForm) {
    leadForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("clientName");
      const agreeInput = document.getElementById("privacyAgree");
      const nameError = document.getElementById("nameError");
      const phoneError = document.getElementById("phoneError");
      const agreeError = document.getElementById("agreeError");
      const submitBtn = document.getElementById("submitLeadBtn");

      if (nameError) nameError.textContent = "";
      if (phoneError) phoneError.textContent = "";
      if (agreeError) agreeError.textContent = "";
      if (formStatus) {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }

      let isValid = true;
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const phoneDigits = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";

      if (nameVal.length < 2) {
        if (nameError) nameError.textContent = "Укажите ваше имя";
        isValid = false;
      }

      if (phoneDigits.length < 11) {
        if (phoneError) phoneError.textContent = "Введите корректный номер телефона";
        isValid = false;
      }

      if (agreeInput && !agreeInput.checked) {
        if (agreeError) agreeError.textContent = "Необходимо согласие на обработку данных";
        isValid = false;
      }

      if (!isValid) return;

      const originalBtnText = submitBtn ? submitBtn.textContent : "Отправить заявку";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Отправляем...";
      }

      const payload = {
        name: nameVal,
        phone: phoneInput ? phoneInput.value.trim() : "",
        service: clientServiceSelect ? clientServiceSelect.value : "",
        source: leadSourceInput ? leadSourceInput.value : "Сайт СБ"
      };

      // Определяем, запущен ли сайт на статическом хостинге (GitHub Pages / локально)
      const isStaticPreview =
        window.location.hostname.endsWith("github.io") ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.protocol === "file:";

      try {
        if (isStaticPreview) {
          await new Promise((resolve) => setTimeout(resolve, 450));
          if (formStatus) {
            formStatus.textContent =
              "Заявка принята! Специалист свяжется с вами в ближайшее время.";
            formStatus.classList.add("is-success");
          }
          leadForm.reset();
          if (agreeInput) agreeInput.checked = true;
        } else {
          const response = await fetch("send.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });

          const result = await response.json().catch(() => ({}));
          if (!response.ok || result.success === false) {
            throw new Error(result.message || "Ошибка отправки");
          }

          if (formStatus) {
            formStatus.textContent =
              "Спасибо! Ваша заявка отправлена, мы свяжемся с вами в ближайшее время.";
            formStatus.classList.add("is-success");
          }
          leadForm.reset();
          if (agreeInput) agreeInput.checked = true;
        }
      } catch (err) {
        if (formStatus) {
          formStatus.textContent =
            "Не удалось отправить форму автоматически. Позвоните нам: +7 (908) 140-33-90";
          formStatus.classList.add("is-error");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  // Аккордеон FAQ
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (!questionBtn) return;

    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const btn = other.querySelector(".faq-question");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        questionBtn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Виджет онлайн-чата
  const chatLauncher = document.getElementById("chatLauncher");
  const chatWindow = document.getElementById("chatWindow");
  const closeChatBtn = document.getElementById("closeChatBtn");
  const chatPrompt = document.getElementById("chatPrompt");
  const closePromptBtn = document.getElementById("closePromptBtn");
  const chatBadge = document.getElementById("chatBadge");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  const toggleChat = (forceOpen) => {
    if (!chatWindow || !chatLauncher) return;
    const shouldOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : !chatWindow.classList.contains("is-open");

    chatWindow.classList.toggle("is-open", shouldOpen);
    chatWindow.setAttribute("aria-hidden", String(!shouldOpen));
    chatLauncher.setAttribute("aria-expanded", String(shouldOpen));

    if (shouldOpen) {
      if (chatPrompt) chatPrompt.classList.add("is-hidden");
      if (chatBadge) chatBadge.classList.add("is-hidden");
      if (chatInput) chatInput.focus();
    }
  };

  if (chatLauncher) {
    chatLauncher.addEventListener("click", () => toggleChat());
  }
  if (closeChatBtn) {
    closeChatBtn.addEventListener("click", () => toggleChat(false));
  }
  if (closePromptBtn && chatPrompt) {
    closePromptBtn.addEventListener("click", () => {
      chatPrompt.classList.add("is-hidden");
    });
  }

  const getBotReply = (text) => {
    const q = text.toLowerCase();
    if (q.includes("обуч") || q.includes("выезд") || q.includes("инструктаж")) {
      return "Мы выезжаем на объект и проводим очное обучение персонала по ГО, ЧС и антитеррористической защищённости с отработкой действий на месте. Оставьте номер телефона — согласуем удобную дату.";
    }
    if (q.includes("го") || q.includes("чс") || q.includes("мчс") || q.includes("план")) {
      return "Разрабатываем полный пакет документов по ГО и ЧС: планы ГО и действий при ЧС, приказы, положения, программы инструктажей и паспорта ПОО с согласованием в МЧС. Напишите тип объекта для точного расчёта.";
    }
    if (q.includes("цен") || q.includes("стоим") || q.includes("сколько") || q.includes("паспорт")) {
      return "Стоимость разработки паспорта безопасности зависит от площади и назначения объекта (категории АТЗ). Оставьте контакт в форме «Заказать расчёт» или позвоните: +7 (908) 140-33-90.";
    }
    return "Спасибо за обращение! Подскажите тип вашего объекта и город — специалист подготовит перечень обязательных документов и расчёт стоимости. Либо позвоните нам: +7 (908) 140-33-90.";
  };

  const appendChatMessage = (text, sender = "user") => {
    if (!chatMessages) return;
    const msg = document.createElement("div");
    msg.className = `chat-msg ${sender === "user" ? "chat-msg-user" : "chat-msg-bot"}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  document.querySelectorAll("[data-chat-topic]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const topic = chip.getAttribute("data-chat-topic") || chip.textContent.trim();
      appendChatMessage(topic, "user");
      setTimeout(() => appendChatMessage(getBotReply(topic), "bot"), 350);
    });
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      appendChatMessage(text, "user");
      chatInput.value = "";
      setTimeout(() => appendChatMessage(getBotReply(text), "bot"), 400);
    });
  }
});
