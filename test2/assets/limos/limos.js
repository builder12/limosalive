/* Quote form helper: put the city, bus type, vehicle or trip the visitor picked into each notes box. */
(function () {
  var p = new URLSearchParams(location.search), lines = [], v = document.querySelector('[data-vehicle]'), t = document.querySelector('[data-service]');
  if (v) lines.push('Vehicle: ' + v.getAttribute('data-vehicle'));
  if (t) lines.push('Trip: ' + t.getAttribute('data-service'));
  if (p.get('city')) lines.push('Pickup city: ' + p.get('city').slice(0, 60));
  if (p.get('bus')) lines.push('Vehicle type: ' + p.get('bus').slice(0, 60));
  if (!lines.length) return;
  document.querySelectorAll('.la-quote textarea').forEach(function (box) {
    if (!box.value) box.value = lines.join('\n') + '\n';
  });
})();
