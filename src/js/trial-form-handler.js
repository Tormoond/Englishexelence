import { GREETINGS } from './greeting-words';
import { reduceMotion } from './reduced-motion';

/*
 * Trial request form.
 *
 * To connect it: put the form service address into the form's action in
 * partials/trial.html, e.g. action="https://formspree.io/f/abcdwxyz". While action is
 * missing, nothing is sent and the form says so. Success is shown only after the service
 * confirms the request.
 */
const formRef = document.getElementById('trial-form');

if (formRef) {
  const replyRef = document.getElementById('trial-reply');
  const infoRef = document.querySelector('.js-trial-info');
  const stepReplyRef = document.querySelector('.js-step-reply');
  const statusRef = formRef.querySelector('.js-form-status');
  const submitRef = formRef.querySelector('button[type="submit"]');
  const nameRef = document.getElementById('f-name');
  const langRef = document.getElementById('f-lang');
  const formatRef = document.getElementById('f-format');
  const contactRef = document.getElementById('f-contact');
  const contactLabelRef = document.querySelector('label[for="f-contact"]');
  const contactErrRef = document.getElementById('f-contact-err');
  const planRef = formRef.querySelector('.js-plan-pick');
  const planInputRef = formRef.elements.plan;
  const schoolEmail = 'hello@lingvaexcellence.com';
  const submitLabel = submitRef.textContent;

  formRef.noValidate = true; // our own messages; without JS the browser's validation stays on

  /* ---------- How to reply: one contact field that adapts ---------- */
  const isPhone = v =>
    /^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ''));
  const METHODS = {
    Email: {
      label: 'Your email',
      placeholder: 'you@example.com',
      type: 'email',
      autocomplete: 'email',
      field: 'email',
      ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
      err: 'Enter an email like you@example.com.',
      step: 'We email you within 24 hours',
      next: c => ['We will email ', c, ' within 24 hours to pick a time.'],
    },
    'Phone call': {
      label: 'Your phone number',
      placeholder: '+420 123 456 789',
      type: 'tel',
      autocomplete: 'tel',
      field: 'phone',
      ok: isPhone,
      err: 'Enter your full number, like +420 123 456 789.',
      step: 'We call you within 24 hours',
      next: c => ['We will call ', c, ' within 24 hours to pick a time.'],
    },
    WhatsApp: {
      label: 'Your WhatsApp number',
      placeholder: '+420 123 456 789',
      type: 'tel',
      autocomplete: 'tel',
      field: 'whatsapp',
      ok: v => isPhone(v) && /^(\+|00)/.test(v),
      err: 'Enter your number with the country code, like +420 123 456 789.',
      step: 'We message you on WhatsApp within 24 hours',
      next: c => [
        'We will message ',
        c,
        ' on WhatsApp within 24 hours to pick a time.',
      ],
    },
    Telegram: {
      label: 'Your Telegram username or number',
      placeholder: '@username',
      type: 'text',
      autocomplete: 'off',
      field: 'telegram',
      ok: v =>
        /^@?[A-Za-z]\w{4,31}$/.test(v) || (isPhone(v) && /^(\+|00)/.test(v)),
      err: 'Enter a username like @anna_nova, or a number with the country code.',
      step: 'We message you on Telegram within 24 hours',
      next: c => [
        'We will message ',
        c,
        ' on Telegram within 24 hours to pick a time.',
      ],
    },
  };
  const typed = {}; // what was typed for each method, so switching back loses nothing
  let method = 'Email';

  const markNew = el => {
    el.classList.remove('is-new');
    void el.offsetWidth;
    el.classList.add('is-new');
  };
  const setMethod = next => {
    const from = METHODS[method];
    const to = METHODS[next];
    typed[from.field] = contactRef.value;
    method = next;
    /* a phone number is worth carrying over between the two number fields */
    const twin = { phone: 'whatsapp', whatsapp: 'phone' }[to.field];
    contactLabelRef.textContent = to.label;
    contactRef.type = to.type;
    contactRef.placeholder = to.placeholder;
    contactRef.setAttribute('autocomplete', to.autocomplete);
    contactRef.setAttribute('autocapitalize', 'none');
    contactRef.value = typed[to.field] || typed[twin] || '';
    contactErrRef.textContent = to.err;
    setError(contactRef, false);
    if (from !== to) markNew(contactLabelRef);
    if (stepReplyRef.textContent !== to.step) {
      stepReplyRef.textContent = to.step;
      markNew(stepReplyRef);
    }
  };

  /* ---------- Validation ---------- */
  const setError = (input, bad) => {
    input.closest('.field').classList.toggle('has-error', bad);
    const target = input._cselectBtn || input;
    if (bad) {
      target.setAttribute('aria-invalid', 'true');
      target.setAttribute('aria-describedby', input.id + '-err');
    } else {
      target.removeAttribute('aria-invalid');
      target.removeAttribute('aria-describedby');
    }
  };
  const valid = input => {
    const v = input.value.trim();
    return input === contactRef ? METHODS[method].ok(v) : v !== '';
  };
  const check = input => {
    const ok = valid(input);
    setError(input, !ok);
    return ok;
  };
  const needed = [nameRef, langRef, contactRef];
  needed.forEach(el => {
    el.addEventListener('blur', () => {
      if (el.value.trim()) check(el);
    });
    ['input', 'change'].forEach(type =>
      el.addEventListener(type, () => {
        if (el.closest('.field').classList.contains('has-error')) check(el);
      })
    );
  });

  formRef.querySelectorAll('[name="reply_by"]').forEach(radio => {
    radio.addEventListener('change', () => setMethod(radio.value));
  });
  setMethod(
    (formRef.querySelector('[name="reply_by"]:checked') || { value: 'Email' })
      .value
  ); // the browser may restore a choice

  /* ---------- Choices made elsewhere on the page arrive in the form ---------- */
  const setSelect = (select, value) => {
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  };
  /* point at what was filled in, once it scrolls into view */
  const pointAt = el => {
    const io = new IntersectionObserver(
      entries => {
        if (!entries.some(en => en.isIntersecting)) return;
        io.disconnect();
        el.classList.remove('just-set');
        void el.offsetWidth;
        el.classList.add('just-set');
      },
      { threshold: 1 }
    );
    io.observe(el);
  };
  const setPlan = plan => {
    planInputRef.value = plan;
    planRef.hidden = !plan;
    planRef.querySelector('strong').textContent = plan;
  };

  document.querySelectorAll('[data-lang]').forEach(a =>
    a.addEventListener('click', () => {
      showForm();
      setSelect(langRef, a.dataset.lang);
      pointAt(langRef.closest('.field'));
    })
  );
  document.querySelectorAll('[data-plan]').forEach(a =>
    a.addEventListener('click', () => {
      showForm();
      const group =
        document
          .querySelector('.js-price-switch [data-format="group"]')
          .getAttribute('aria-checked') === 'true';
      setPlan(a.dataset.plan);
      setSelect(formatRef, group ? 'Group club' : 'Individual lessons');
      pointAt(planRef);
      pointAt(formatRef.closest('.field'));
    })
  );
  planRef.querySelector('button').addEventListener('click', () => {
    setPlan('');
    nameRef.focus();
  });

  /* ---------- Sending ---------- */
  const collect = () => {
    const level = formRef.querySelector('[name="level"]:checked');
    return {
      name: nameRef.value.trim(),
      language: langRef.value,
      reply_by: method,
      contact: contactRef.value.trim(),
      level: level ? level.value : '',
      format: formatRef.value,
      plan: planInputRef.value,
    };
  };
  const mailLink = d => {
    const body = [
      `Name: ${d.name}`,
      `Language: ${d.language}`,
      `Reply by: ${d.reply_by}, ${d.contact}`,
      d.level && `Level: ${d.level}`,
      d.format && `Format: ${d.format}`,
      d.plan && `Interested in: ${d.plan}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${schoolEmail}?subject=${encodeURIComponent(`Free ${d.language} trial lesson`)}&body=${encodeURIComponent(body)}`;
  };
  const clearStatus = () => {
    statusRef.hidden = true;
    statusRef.textContent = '';
  };
  const showStatus = (title, text, data) => {
    const strong = document.createElement('strong');
    strong.textContent = title;
    const p = document.createElement('p');
    p.textContent = text;
    const link = document.createElement('a');
    link.href = mailLink(data);
    link.textContent = 'Email us these details instead';
    statusRef.replaceChildren(strong, p, link);
    statusRef.hidden = false;
  };

  let sending = false;
  const setSending = on => {
    sending = on;
    submitRef.setAttribute('aria-disabled', String(on)); // stays focusable, unlike disabled
    submitRef.classList.toggle('is-sending', on);
    submitRef.textContent = on ? 'Sending' : submitLabel;
    if (on) {
      const dots = document.createElement('span');
      dots.className = 'typing';
      dots.setAttribute('aria-hidden', 'true');
      dots.append(...[1, 2, 3].map(() => document.createElement('i')));
      submitRef.append(dots);
    }
  };

  const send = async (endpoint, d) => {
    const body = new FormData();
    Object.entries(d).forEach(([key, value]) => {
      if (value && key !== 'contact') body.append(key, value);
    });
    body.append(METHODS[d.reply_by].field, d.contact);
    body.append('_subject', `Trial request: ${d.language}, ${d.name}`);
    body.append('_gotcha', formRef.elements._gotcha.value);
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 15000);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
        signal: abort.signal,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
    } finally {
      clearTimeout(timer);
    }
  };

  formRef.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    clearStatus();
    const bad = needed.filter(el => !check(el));
    if (bad.length) {
      (bad[0]._cselectBtn || bad[0]).focus();
      return;
    }

    const data = collect();
    const endpoint = formRef.getAttribute('action');
    if (!endpoint) {
      showStatus(
        'Online booking is not open yet.',
        'Nothing was sent. Your details are still here.',
        data
      );
      return;
    }
    setSending(true);
    try {
      await send(endpoint, data);
    } catch (err) {
      setSending(false);
      submitRef.textContent = 'Try again';
      if (err.name === 'AbortError') {
        showStatus(
          'We could not confirm your request.',
          'The connection is slow. Try again; if it arrives twice, we will reply once.',
          data
        );
      } else if (navigator.onLine === false) {
        showStatus(
          'You are offline.',
          'Nothing was sent. Connect to the internet and try again; your details are still here.',
          data
        );
      } else {
        showStatus(
          'Your request was not sent.',
          'Try again in a moment. Your details are still here.',
          data
        );
      }
      return;
    }
    const landName = await liftName();
    setSending(false);
    showReply(data);
    landName();
  });

  /* ---------- The reply: answers in the language the visitor wants to learn ---------- */
  const slot = key => replyRef.querySelector(`[data-reply="${key}"]`);

  /*
   * The form clears away and only the typed name stays; the returned function flies it
   * to the greeting, where the handwriting takes over. Without motion, or when either
   * end is out of sight, the reply simply replaces the form.
   */
  const inView = r =>
    r.width > 0 && r.top >= 60 && r.bottom <= window.innerHeight;
  const liftName = async () => {
    const nothing = () => {};
    if (reduceMotion || document.hidden) return nothing;

    const field = nameRef.getBoundingClientRect();
    let nameEl = null;
    let from;
    if (inView(field)) {
      nameEl = document.createElement('span');
      nameEl.className = 'flying-name';
      nameEl.setAttribute('aria-hidden', 'true');
      nameEl.textContent = nameRef.value.trim();
      document.body.append(nameEl);
      const style = getComputedStyle(nameRef);
      nameEl.style.font = style.font;
      nameEl.style.lineHeight = 1;
      const { width, height } = nameEl.getBoundingClientRect();
      const inset =
        parseFloat(style.paddingLeft) + parseFloat(style.borderLeftWidth);
      const x =
        style.textAlign === 'center'
          ? field.left + (field.width - width) / 2
          : field.left + inset;
      from = { x, y: field.top + (field.height - height) / 2, width, height };
      nameEl.style.transform = `translate(${from.x}px, ${from.y}px)`;
      if (width > field.width - inset * 2) {
        nameEl.remove(); // too long for the field: it was cut off there
        nameEl = null;
      }
    }

    const leaving = Array.from(formRef.children).map(el =>
      el.animate(
        { opacity: 0 },
        { duration: 160, easing: 'ease-out', fill: 'forwards' }
      )
    );
    await Promise.race([
      Promise.all(leaving.map(animation => animation.finished)),
      new Promise(resolve => setTimeout(resolve, 400)), // a tab in the background does not animate
    ]);

    return () => {
      leaving.forEach(animation => animation.cancel()); // the form is hidden by now
      if (!nameEl) return;
      const target = slot('name');
      const to = target.getBoundingClientRect();
      if (!inView(to) || target.getClientRects().length > 1) {
        nameEl.remove();
        return;
      }
      const scale = to.width / from.width;
      const y = to.top + (to.height - from.height) / 2;
      const flight = nameEl.animate(
        {
          transform: [
            `translate(${from.x}px, ${from.y}px)`,
            `translate(${to.left}px, ${y}px) scale(${scale})`,
          ],
          color: [
            getComputedStyle(nameEl).color,
            getComputedStyle(target).color,
          ],
        },
        {
          duration: 600,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        }
      );
      nameEl.animate(
        { opacity: [1, 0] },
        { duration: 260, delay: 340, fill: 'forwards' }
      );
      flight.finished.finally(() => nameEl.remove());
    };
  };

  function showReply(d) {
    const { word, lang } = GREETINGS[d.language];
    slot('hello').textContent = word;
    slot('hello').lang = lang;
    slot('name').textContent = d.name;
    replyRef
      .querySelector('.reply-hello')
      .classList.toggle('is-long', d.name.length > 14);
    slot('language').textContent = d.language;
    const [before, who, after] = METHODS[d.reply_by].next(d.contact);
    const strong = document.createElement('strong');
    strong.textContent = who;
    slot('next').replaceChildren(before, strong, after);
    [
      ['level', d.level],
      ['format', d.format],
      ['plan', d.plan],
    ].forEach(([key, value]) => {
      slot(key).textContent = value;
      slot(key).parentNode.hidden = !value;
    });
    slot('list').hidden = !(d.level || d.format || d.plan);

    /* same footprint on wide screens, so the page does not jump */
    replyRef.style.minHeight = window.matchMedia('(min-width: 961px)').matches
      ? formRef.offsetHeight + 'px'
      : '';
    formRef.hidden = true;
    replyRef.hidden = false;
    infoRef.classList.add('is-sent');
    replyRef.querySelector('h3').focus({ preventScroll: true });
    const top = replyRef.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) {
      const fits = replyRef.offsetHeight < window.innerHeight - 120;
      replyRef.scrollIntoView({
        block: fits ? 'center' : 'start',
        behavior: 'instant',
      }); // start stays clear of the sticky header
    }
  }
  function showForm() {
    if (!formRef.hidden) return;
    replyRef.hidden = true;
    formRef.hidden = false;
    infoRef.classList.remove('is-sent');
  }
  replyRef.querySelector('button').addEventListener('click', () => {
    showForm();
    nameRef.focus();
  });
}
