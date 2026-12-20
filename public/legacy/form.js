// Compatibility adapter for the preserved Contact Form 7 markup.
document.querySelectorAll('form.wpcf7-form').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const english = document.documentElement.lang.startsWith('en');
    const fields = new FormData(form);
    const consent = form.querySelector('input[type="checkbox"][name^="acceptance"]');
    const data = {
      name: fields.get('your-name') || '', email: fields.get('your-email') || '',
      product: fields.get('page-title') || '',
      phone: fields.get('telefon') || fields.get('numertel') || fields.get('your-phone') || '',
      message: fields.get('your-message') || '', privacy: consent?.checked ? 'on' : '',
      formPage: location.pathname, formId: 'legacy-contact-form'
    };
    let status = form.querySelector('.wpcf7-response-output');
    if (!status) { status = document.createElement('p'); form.append(status); }
    status.setAttribute('role', 'status');
    status.style.display = 'block';
    if (!data.name.trim() || !data.message.trim() || !(data.email.trim() || data.phone.trim()) || !data.privacy) {
      status.textContent = english ? 'Enter your name, message, email or phone and accept the consent.' : 'Podaj imię, wiadomość, e-mail lub telefon i zaakceptuj zgodę.';
      return;
    }
    const button = form.querySelector('[type="submit"]');
    if (button) button.disabled = true;
    status.textContent = english ? 'Sending…' : 'Wysyłanie…';
    try {
      const response = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || (english ? 'Unable to send the message.' : 'Nie udało się wysłać wiadomości.'));
      form.reset();
      status.textContent = english ? 'Thank you. Your message has been sent.' : 'Dziękujemy. Wiadomość została wysłana.';
    } catch (error) { status.textContent = error.message; }
    finally { if (button) button.disabled = false; }
  });
});
