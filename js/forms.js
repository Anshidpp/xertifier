const form = document.querySelector('form'), status_ = form.querySelector('[role=status]');
function check(f) {
    const v = f.value.trim(); let m = '';
    if (f.required && !v) m = 'Please fill in this field.';
    else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) m = 'Enter an email like name@company.com.';
    else if (f.type === 'tel' && v.replace(/\D/g, '').length < 7) m = 'Enter a valid phone number.';
    f.setAttribute('aria-invalid', !!m); f.parentElement.querySelector('small').textContent = m; return !m
}
const fields = [...form.querySelectorAll('input,select,textarea')];
fields.forEach(f => f.addEventListener('input', () => { status_.textContent = ''; if (f.getAttribute('aria-invalid') === 'true') check(f) }));
form.addEventListener('submit', e => {
    e.preventDefault(); const bad = fields.filter(f => !check(f)); if (bad.length) return bad[0].focus();
    const b = form.querySelector('button'); b.disabled = true; b.textContent = 'Checking…';
    // BACKEND: replace this timeout with a fetch() POST to your form or email service.
    setTimeout(() => { b.disabled = false; b.textContent = 'Check enquiry'; status_.textContent = 'Your details are complete. Online sending is not connected yet, so nothing was sent.' }, 800)
});
const want = new URLSearchParams(location.search).get('service');
if (want) form.elements.service.value = want;
