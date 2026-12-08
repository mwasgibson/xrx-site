(function () {
  var socialProfiles = [
    ['Facebook · XRX Technologies Limited', 'https://www.facebook.com/search/top/?q=XRX%20Technologies%20Limited'],
    ['X · @xrxtechnologies', 'https://x.com/xrxtechnologies'],
    ['Instagram · @xrxtechnologiesltd', 'https://www.instagram.com/xrxtechnologiesltd/'],
    ['LinkedIn · XRX Technologies', 'https://www.linkedin.com/search/results/companies/?keywords=XRX%20Technologies'],
    ['YouTube · XRX Technologies', 'https://www.youtube.com/results?search_query=xrx+technologies']
  ];

  document.querySelectorAll('footer .foot-grid').forEach(function (footer) {
    var contact = Array.prototype.find.call(footer.children, function (column) {
      var heading = column.querySelector('h4');
      return heading && heading.textContent.trim().toLowerCase() === 'contact';
    });

    if (!contact || contact.querySelector('.social-links')) return;

    var heading = document.createElement('h4');
    heading.textContent = 'Follow XRX';
    var links = document.createElement('div');
    links.className = 'social-links';
    links.setAttribute('aria-label', 'XRX social networks');

    socialProfiles.forEach(function (profile) {
      var link = document.createElement('a');
      link.href = profile[1];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = profile[0];
      links.appendChild(link);
    });

    contact.appendChild(heading);
    contact.appendChild(links);
  });

  var whatsappButton = document.querySelector('a.wa');
  if (!whatsappButton) {
    whatsappButton = document.createElement('a');
    whatsappButton.href = 'https://wa.me/254768608806?text=Hello%20XRX%20Technologies%2C%20I%27d%20like%20to%20enquire.';
    whatsappButton.rel = 'noopener noreferrer';
    whatsappButton.textContent = 'Continue to WhatsApp';
  }

  whatsappButton.className = 'contact-choice whatsapp-choice';
  whatsappButton.removeAttribute('aria-label');
  whatsappButton.removeAttribute('style');
  whatsappButton.removeAttribute('target');

  var contactWidget = document.createElement('div');
  contactWidget.className = 'contact-widget';

  var launcher = document.createElement('button');
  launcher.className = 'contact-launcher';
  launcher.type = 'button';
  launcher.textContent = 'Chat';
  launcher.setAttribute('aria-label', 'Choose WhatsApp or the XRX chatbot');
  launcher.setAttribute('aria-expanded', 'false');

  var choices = document.createElement('div');
  choices.className = 'contact-panel';
  choices.hidden = true;
  choices.setAttribute('aria-label', 'Choose a way to chat');

  var panelHeading = document.createElement('h2');
  panelHeading.textContent = 'How can we help?';
  choices.appendChild(panelHeading);

  var assistantChoice = document.createElement('button');
  assistantChoice.className = 'contact-choice assistant-choice';
  assistantChoice.type = 'button';
  assistantChoice.textContent = 'Chat with our assistant';
  choices.appendChild(whatsappButton);
  choices.appendChild(assistantChoice);

  var chatbot = document.createElement('section');
  chatbot.className = 'chatbot-panel';
  chatbot.hidden = true;
  chatbot.setAttribute('aria-label', 'XRX automated website assistant');

  var chatHeader = document.createElement('div');
  chatHeader.className = 'chatbot-header';
  var chatTitle = document.createElement('h2');
  chatTitle.textContent = 'XRX website assistant';
  var backButton = document.createElement('button');
  backButton.className = 'chatbot-back';
  backButton.type = 'button';
  backButton.textContent = 'Back';
  backButton.setAttribute('aria-label', 'Back to chat options');
  chatHeader.appendChild(chatTitle);
  chatHeader.appendChild(backButton);

  var messages = document.createElement('div');
  messages.className = 'chatbot-messages';
  messages.setAttribute('role', 'log');
  messages.setAttribute('aria-live', 'polite');
  messages.setAttribute('aria-relevant', 'additions');

  var chatForm = document.createElement('form');
  chatForm.className = 'chatbot-form';
  var chatInput = document.createElement('input');
  chatInput.type = 'text';
  chatInput.name = 'question';
  chatInput.maxLength = 400;
  chatInput.autocomplete = 'off';
  chatInput.placeholder = 'Ask a question';
  chatInput.setAttribute('aria-label', 'Ask the XRX website assistant a question');
  chatInput.required = true;
  var sendButton = document.createElement('button');
  sendButton.type = 'submit';
  sendButton.textContent = 'Send';
  chatForm.appendChild(chatInput);
  chatForm.appendChild(sendButton);

  chatbot.appendChild(chatHeader);
  chatbot.appendChild(messages);
  chatbot.appendChild(chatForm);
  contactWidget.appendChild(choices);
  contactWidget.appendChild(chatbot);
  contactWidget.appendChild(launcher);
  document.body.appendChild(contactWidget);

  function addChatMessage(text, sender) {
    var message = document.createElement('p');
    message.className = 'chat-message ' + sender;
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function answerQuestion(question) {
    var query = question.toLowerCase();
    if (/\b(hello|hi|hey)\b/.test(query)) {
      return 'Hello! I can help with products, quotes, technical support, and our office location.';
    }
    if (/\b(quote|price|pricing|cost|buy|purchase)\b/.test(query)) {
      return 'To request a quote, use the Request a Quote form on the Contact page. Include the product or service and any relevant model or quantity. The form prepares an email for you to send.';
    }
    if (/\b(toner|cartridge|printer|machine|product|model)\b/.test(query)) {
      return 'XRX supplies Xerox printers and multifunction machines, genuine toners, and printing equipment. Share your machine model or requirements through the Contact page to ask about availability and pricing.';
    }
    if (/\b(support|repair|technical|warranty|error|problem|issue)\b/.test(query)) {
      return 'For technical help, visit the Customer Support page or use the Contact page form. Include your machine model and a description of the issue. Warranty terms depend on the product and purchase.';
    }
    if (/\b(address|location|office|map|directions)\b/.test(query)) {
      return 'XRX Technologies is at Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi. Open the Contact page for the map.';
    }
    if (/\b(hour|hours|open|closing|business)\b/.test(query)) {
      return 'I don’t have confirmed business hours. Please contact info@xrxtechnologies.co.ke before visiting.';
    }
    if (/\b(signature|sign|docushare|document|unibind|it support)\b/.test(query)) {
      return 'XRX offers E-Signature, Xerox DocuShare Go, document management, UniBind, and IT support. Visit the Services page or contact XRX to discuss your needs.';
    }
    return 'I’m an automated assistant for common website questions, so I may not know that one. Please use the Contact page or choose WhatsApp from the chat options to reach XRX.';
  }

  addChatMessage('Hi! I’m XRX’s automated website assistant. I can answer common questions about products, quotes, support, and our location.', 'assistant');

  launcher.addEventListener('click', function () {
    var isOpen = !choices.hidden || !chatbot.hidden;
    choices.hidden = isOpen;
    chatbot.hidden = true;
    launcher.setAttribute('aria-expanded', String(!isOpen));
    if (!isOpen) launcher.setAttribute('aria-label', 'Close chat options');
    else launcher.setAttribute('aria-label', 'Choose WhatsApp or the XRX chatbot');
  });

  assistantChoice.addEventListener('click', function () {
    choices.hidden = true;
    chatbot.hidden = false;
    chatInput.focus();
  });

  backButton.addEventListener('click', function () {
    chatbot.hidden = true;
    choices.hidden = false;
    assistantChoice.focus();
  });

  chatForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var question = chatInput.value.trim();
    if (!question) return;
    addChatMessage(question, 'visitor');
    addChatMessage(answerQuestion(question), 'assistant');
    chatInput.value = '';
    chatInput.focus();
  });

  function getField(name) {
    var field = document.getElementById(name);
    return field ? field.value.trim() : '';
  }

  // Pre-select topic when arriving from product/service links
  document.querySelectorAll('[data-product]').forEach(function (a) {
    a.addEventListener('click', function () {
      try {
        sessionStorage.setItem('xrx-topic', a.getAttribute('data-product') || '');
      } catch (e) {}
    });
  });

  var form = document.getElementById('qf');
  if (!form) return;

  var topic = document.getElementById('topic');
  if (topic) {
    try {
      var saved = sessionStorage.getItem('xrx-topic');
      if (saved) {
        for (var i = 0; i < topic.options.length; i++) {
          if (topic.options[i].text === saved) {
            topic.selectedIndex = i;
            break;
          }
        }
        sessionStorage.removeItem('xrx-topic');
      }
    } catch (e) {}
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var honeypot = form.elements.namedItem('website');
    if (honeypot && honeypot.value.trim()) return;

    var name = getField('name');
    var email = getField('email');
    var phone = getField('phone');
    var topicVal = topic ? topic.value : '';
    var msg = getField('msg');
    var status = document.getElementById('fm');

    var body =
      'Name: ' + name +
      '\nEmail: ' + email +
      '\nPhone: ' + phone +
      '\nInterested in: ' + topicVal +
      '\n\n' + msg;

    var mailto =
      'mailto:info@xrxtechnologies.co.ke?subject=' +
      encodeURIComponent('Website enquiry: ' + topicVal) +
      '&body=' +
      encodeURIComponent(body);

    if (status) {
      status.textContent = 'Your email app should open with your request ready to send. Please send the email to complete your enquiry.';
    }
    window.location.href = mailto;
  });
})();
