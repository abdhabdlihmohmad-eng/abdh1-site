(() => {
  const address = document.getElementById('contractAddress').textContent.trim();
  const button = document.getElementById('copyButton');
  const label = document.getElementById('copyLabel');
  const toast = document.getElementById('toast');
  let timer;
  button.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(address);
      } else {
        const field = document.createElement('textarea');
        field.value = address;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard copy failed');
      }
      label.textContent = 'Copied!';
      button.classList.add('copied');
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = 'Copy';
        button.classList.remove('copied');
        toast.classList.remove('show');
      }, 2100);
    } catch (_) {
      label.textContent = 'Select address';
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = 'Copy'; }, 2100);
    }
  });
})();
