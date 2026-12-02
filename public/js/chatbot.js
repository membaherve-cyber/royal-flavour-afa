/* Royal Flavor by AFA — Enterprise Hybrid AI Chatbot widget
 * Talks ONLY to our own /api/chatbot/* endpoints. The AI Gateway is the sole
 * path to Groq / Gemini; no provider URL, key or model is ever exposed here. */
(function () {
  'use strict';

  var CFG = window.RF_CHATBOT || {};
  var root = document.getElementById('rf-chatbot');
  if (!root) return;

  var elsExtra = {
    wa:      document.getElementById('rfcb-wa'),
    waLink:  document.getElementById('rfcb-wa-link'),
    waLabel: document.getElementById('rfcb-wa-label'),
    handoverWa: document.getElementById('rfcb-handover-wa')
  };

  var els = {
    launcher: document.getElementById('rfcb-launcher'),
    panel:    document.getElementById('rfcb-panel'),
    messages: document.getElementById('rfcb-messages'),
    input:    document.getElementById('rfcb-input'),
    form:     document.getElementById('rfcb-form'),
    send:     document.getElementById('rfcb-send'),
    clear:    document.getElementById('rfcb-clear'),
    close:    document.getElementById('rfcb-close'),
    status:   document.getElementById('rfcb-status'),
    suggestions: document.getElementById('rfcb-suggestions'),
    handover:    document.getElementById('rfcb-handover'),
    handoverBtn: document.getElementById('rfcb-handover-btn'),
    feedback:    document.getElementById('rfcb-feedback'),
    badge:       document.getElementById('rfcb-badge')
  };

  var state = {
    uuid: sessionStorage.getItem('rf_chatbot_uuid') || '',
    lang: root.dataset.lang || 'fr',
    open: false,
    busy: false,
    whatsapp: (CFG.whatsapp || ""),
    whatsappUrl: "",
    whatsappLoaded: false,
    slots: {}
  };

  var TEXT = {
    fr: {
      greeting: 'Bonjour et bienvenue chez Royal Flavor by AFA ! 👋 Comment puis-je vous aider à organiser votre événement ?',
      typing:   'L\'assistant écrit…',
      error:    'Désolé, une erreur technique est survenue. Notre équipe reste joignable sur WhatsApp.',
      cleared:  'Conversation effacée.',
      handover: 'Un membre de notre équipe vous contactera rapidement. Vos informations ont été transmises.'
    },
    en: {
      greeting: 'Hello and welcome to Royal Flavor by AFA! 👋 How can I help you plan your event?',
      typing:   'The assistant is typing…',
      error:    'Sorry, a technical error occurred. Our team remains reachable on WhatsApp.',
      cleared:  'Conversation cleared.',
      handover: 'A member of our team will contact you shortly. Your details have been passed on.'
    }
  };

  function t(key) { return (TEXT[state.lang] || TEXT.fr)[key]; }

  var WHATSAPP_TEXT = {
    fr: {
      cta:     'Continuer sur WhatsApp',
      handover:'Ouvrir WhatsApp avec mes informations',
      recap:   'Bonjour Royal Flavor by AFA 👋 Je discutais avec votre assistant virtuel et souhaite parler à un membre de votre équipe.'
    },
    en: {
      cta:     'Continue on WhatsApp',
      handover:'Open WhatsApp with my details',
      recap:   'Hello Royal Flavor by AFA 👋 I was chatting with your virtual assistant and would like to speak with a member of your team.'
    }
  };

  /** Update the WhatsApp referral link (number + pre-filled message + language). */
  function setWhatsApp(number, url) {
    if (!number && !url) return;
    state.whatsapp = number || state.whatsapp;
    state.whatsappUrl = url || buildWaUrl(state.whatsapp, WHATSAPP_TEXT[state.lang].recap);
    if (elsExtra.waLink) {
      elsExtra.waLink.href = state.whatsappUrl;
    }
    if (elsExtra.waLabel) {
      elsExtra.waLabel.textContent = WHATSAPP_TEXT[state.lang].cta;
    }
    if (elsExtra.handoverWa) {
      elsExtra.handoverWa.textContent = WHATSAPP_TEXT[state.lang].handover + ' →';
    }
  }

  function buildWaUrl(digits, message) {
    if (!digits) return '#';
    var clean = String(digits).replace(/\D/g, '');
    return 'https://wa.me/' + clean + '?text=' + encodeURIComponent(message);
  }

  /** Turn bare phone numbers inside assistant messages into tappable links. */
  function linkifyPhoneNumbers(container) {
    var waNumber = state.whatsapp || (CFG.whatsapp || '');
    var waDigits = String(waNumber).replace(/\D/g, '');

    // +237 695 51 15 34 / +237 677 91 58 00 style patterns
    var phoneRe = /(\+?237[\s.-]?)?([67]\d{2})[\s.-]?(\d{2})[\s.-]?(\d{2})[\s.-]?(\d{2})/g;

    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          if (phoneRe.test(child.nodeValue)) {
            phoneRe.lastIndex = 0;
            var frag = document.createDocumentFragment();
            var last = 0, m;
            while ((m = phoneRe.exec(child.nodeValue)) !== null) {
              if (m.index > last) {
                frag.appendChild(document.createTextNode(child.nodeValue.slice(last, m.index)));
              }
              var a = document.createElement('a');
              a.href = buildWaUrl(waDigits || '237' + (m[2] + m[3] + m[4] + m[5]).replace(/^237/, ''), '');
              a.target = '_blank';
              a.rel = 'noopener noreferrer';
              a.textContent = m[0];
              frag.appendChild(a);
              last = m.index + m[0].length;
            }
            if (last < child.nodeValue.length) {
              frag.appendChild(document.createTextNode(child.nodeValue.slice(last)));
            }
            node.replaceChild(frag, child);
          }
        } else if (child.nodeType === 1 && !/^(A|SCRIPT|STYLE)$/.test(child.tagName)) {
          walk(child);
        }
      });
    }

    walk(container);
  }

  function escapeHtml(text) {
    var d = document.createElement('div');
    d.textContent = text == null ? '' : String(text);
    return d.innerHTML;
  }

  function renderInline(html) {
    // Only **bold** is supported — everything else stays escaped
    return escapeHtml(html).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function nowTime() {
    return new Date().toLocaleTimeString(state.lang === 'en' ? 'en-GB' : 'fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  function addMessage(role, content, isError) {
    var wrap = document.createElement('div');
    wrap.className = 'rfcb-msg rfcb-msg--' + role + (isError ? ' rfcb-msg--error' : '');
    wrap.innerHTML = renderInline(content) +
      '<span class="rfcb-msg-time">' + escapeHtml(nowTime()) + '</span>';
    els.messages.appendChild(wrap);
    els.messages.scrollTop = els.messages.scrollHeight;
    return wrap;
  }

  function showTyping() {
    var el = document.createElement('div');
    el.className = 'rfcb-typing';
    el.id = 'rfcb-typing';
    el.setAttribute('aria-label', t('typing'));
    el.innerHTML = '<span></span><span></span><span></span>';
    els.messages.appendChild(el);
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  function hideTyping() {
    var el = document.getElementById('rfcb-typing');
    if (el) el.remove();
  }

  function setBusy(busy) {
    state.busy = busy;
    els.send.disabled = busy || !els.input.value.trim();
    if (busy) { els.status.textContent = t('typing'); }
    else      { els.status.textContent = state.lang === 'en' ? 'Online' : 'En ligne'; }
  }

  function renderSuggestions(list) {
    els.suggestions.innerHTML = '';
    (list || []).forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'rfcb-suggestion';
      b.textContent = label;
      b.addEventListener('click', function () {
        els.input.value = label;
        submit();
      });
      els.suggestions.appendChild(b);
    });
  }

  function openPanel() {
    els.panel.hidden = false;
    els.launcher.setAttribute('aria-expanded', 'true');
    state.open = true;
    if (els.badge) els.badge.hidden = true;
    els.input.focus();
    if (!els.messages.childElementCount) addMessage('assistant', t('greeting'));
    loadWhatsAppNumber();
  }

  /** Fetch the business WhatsApp number + deep link from the server. */
  function loadWhatsAppNumber() {
    if (state.whatsappLoaded) return;
    state.whatsappLoaded = true;

    fetch(CFG.routes.bootstrap + '?lang=' + state.lang, {
      headers: { 'Accept': 'application/json' }, credentials: 'same-origin'
    }).then(function (r) { return r.json(); })
      .then(function (d) {
        setWhatsApp(d.whatsapp, d.whatsapp_url);
      })
      .catch(function () {
        // Fall back to the number embedded in the page configuration
        setWhatsApp(CFG.whatsapp, null);
      });
  }

  function closePanel() {
    els.panel.hidden = true;
    els.launcher.setAttribute('aria-expanded', 'false');
    state.open = false;
  }

  function persistUuid(uuid) {
    if (!uuid) return;
    state.uuid = uuid;
    root.dataset.uuid = uuid;
    try { sessionStorage.setItem('rf_chatbot_uuid', uuid); } catch (e) {}
  }

  function call(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': CFG.csrf || '',
        'X-Chatbot-Lang': state.lang
      },
      credentials: 'same-origin',
      body: JSON.stringify(body || {})
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function submit() {
    var text = els.input.value.trim();
    if (!text || state.busy) return;

    addMessage('user', text);
    els.input.value = '';
    setBusy(true);
    showTyping();

    call(CFG.routes.message, { uuid: state.uuid, message: text, language: state.lang })
      .then(function (data) {
        hideTyping();
        persistUuid(data.uuid);
        state.slots = data.slots || {};
        var bubble = addMessage('assistant', data.reply || '');
        // Make any phone number the assistant mentions directly tappable
        linkifyPhoneNumbers(bubble);
        if (data.requires_human) els.handover.hidden = false;
        if (els.feedback) els.feedback.hidden = false;
        if (els.badge) els.badge.hidden = true;
      })
      .catch(function () {
        hideTyping();
        addMessage('assistant', t('error'), true);
      })
      .finally(function () { setBusy(false); els.input.focus(); });
  }

  function clearConversation() {
    var done = function () {
      els.messages.innerHTML = '';
      els.suggestions.innerHTML = '';
      els.handover.hidden = true;
      state.slots = {};
      addMessage('assistant', t('greeting'));
      loadSuggestions();
    };

    if (!state.uuid) { done(); return; }

    fetch(CFG.routes.message.replace(/\/message$/, '/conversation/' + state.uuid + '/clear'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': CFG.csrf || '', 'Accept': 'application/json' },
      credentials: 'same-origin'
    }).then(function () {
      try { sessionStorage.removeItem('rf_chatbot_uuid'); } catch (e) {}
      state.uuid = '';
      root.dataset.uuid = '';
      done();
    }).catch(done);
  }

  function loadSuggestions() {
    fetch(CFG.routes.suggestions + '?lang=' + state.lang, {
      headers: { 'Accept': 'application/json' }, credentials: 'same-origin'
    }).then(function (r) { return r.json(); })
      .then(function (d) { renderSuggestions(d.suggestions); })
      .catch(function () {});
  }

  function setLanguage(lang) {
    state.lang = lang;
    root.dataset.lang = lang;
    document.querySelectorAll('.rfcb-lang-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.lang === lang);
    });
    els.messages.innerHTML = '';
    addMessage('assistant', t('greeting'));
    loadSuggestions();
    setWhatsApp(state.whatsapp, null);
  }

  // ---- Events -----------------------------------------------------------
  els.launcher.addEventListener('click', function () { state.open ? closePanel() : openPanel(); });
  els.close.addEventListener('click', closePanel);
  els.clear.addEventListener('click', clearConversation);
  els.form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  els.input.addEventListener('input', function () { setBusy(state.busy); });
  els.input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
  });

  document.querySelectorAll('.rfcb-lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLanguage(b.dataset.lang); });
  });

  if (els.handoverBtn) {
    els.handoverBtn.addEventListener('click', function () {
      if (!state.uuid) return;
      call(CFG.routes.message.replace(/\/message$/, '/conversation/' + state.uuid + '/handover'), {})
        .then(function (d) {
          addMessage('assistant', d.message || t('handover'));
          // Give the client a one-tap WhatsApp link with the collected
          // details already pre-filled in the message.
          if (d.whatsapp_url && elsExtra.handoverWa) {
            elsExtra.handoverWa.href = d.whatsapp_url;
            elsExtra.handoverWa.hidden = false;
          } else if (elsExtra.handoverWa) {
            elsExtra.handoverWa.href = buildWaUrl(state.whatsapp, WHATSAPP_TEXT[state.lang].recap);
            elsExtra.handoverWa.hidden = false;
          }
        })
        .catch(function () { addMessage('assistant', t('error'), true); });
    });
  }

  if (els.feedback) {
    els.feedback.querySelectorAll('button[data-helpful]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!state.uuid) return;
        call(CFG.routes.message.replace(/\/message$/, '/conversation/' + state.uuid + '/feedback'), {
          helpful: b.dataset.helpful === '1'
        }).catch(function () {});
        els.feedback.hidden = true;
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.open) closePanel();
  });

  setBusy(false);
  loadSuggestions();
})();
