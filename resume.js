/* Resume page: builds the email link here so email-protection proxies can't mangle it. */
(function () {
  const email = 'hasbyaffan' + '@' + 'gmail.com';
  const btn = document.getElementById('email-btn');
  if (btn) btn.href = 'mailto:' + email;
})();
