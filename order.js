/* בונה קישורי הזמנה במייל מתוך data-order-subject ו-data-order-body (שורות מופרדות ב-|). */
(function () {
  var ADDR = 'sochen100@agentmail.to';
  var links = document.querySelectorAll('a[data-order-subject]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var subject = a.getAttribute('data-order-subject') || '';
    var body = (a.getAttribute('data-order-body') || '').split('|').join('\r\n');
    a.href = 'mailto:' + ADDR + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
})();
