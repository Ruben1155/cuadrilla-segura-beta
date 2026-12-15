const escaparHtml = a =>
  String(a ?? '').replace(
    /[&<>"']/g,
    e =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[e],
  );
export { escaparHtml };
