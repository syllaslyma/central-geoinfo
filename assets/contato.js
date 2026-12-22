(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const configured = window.centralGeoinfo?.formEndpoint;
  const endpoint = typeof configured === "string" ? configured.trim() : "";
  if (!/^https:\/\/formspree\.io\/f\/[a-z\d]+\/?$/i.test(endpoint)) return;

  const fields = form.querySelector("[data-form-fields]");
  const status = form.querySelector("[data-form-status]");
  const notice = document.querySelector("[data-form-notice]");
  const submit = form.querySelector('button[type="submit"]');
  const message = form.elements.namedItem("message");
  const name = form.elements.namedItem("name");

  const showStatus = (text, kind) => {
    status.textContent = text;
    status.dataset.state = kind;
  };

  form.action = endpoint;
  fields.disabled = false;
  notice.hidden = true;

  let sending = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const senderName = name.value.trim();
    const messageText = message.value.trim();
    if (!senderName || !messageText) {
      showStatus("Preencha seu nome e sua mensagem.", "error");
      (senderName ? message : name).focus();
      return;
    }

    const data = new FormData(form);
    data.set("name", senderName);
    data.set("message", messageText);

    sending = true;
    fields.disabled = true;
    form.setAttribute("aria-busy", "true");
    submit.textContent = "Enviando…";
    showStatus("Enviando sua mensagem.", "pending");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: controller.signal,
      });

      if (response.ok) {
        form.reset();
        showStatus("Mensagem enviada. Obrigado pelo contato!", "success");
      } else {
        showStatus("Não foi possível enviar a mensagem. Tente novamente ou use o e-mail direto, se estiver disponível.", "error");
      }
    } catch {
      showStatus("Não foi possível confirmar o envio. Verifique a conexão e tente novamente.", "error");
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      fields.disabled = false;
      form.removeAttribute("aria-busy");
      submit.textContent = "Enviar mensagem";
    }
  });
})();
