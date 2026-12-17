const demoNotice = document.querySelector('.demo-notice');
demoNotice?.querySelector('.demo-notice-close')?.addEventListener('click', () => {
  demoNotice.hidden = true;
});
