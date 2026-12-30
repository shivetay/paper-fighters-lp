// Kod z adresu /c/<kod>. Format jak w server/src/codes.ts gry: 8 znaków bez 0/O i 1/I.
const code = location.pathname.replace(/^\/c\/?/, '').replace(/\/$/, '').toUpperCase();
const valid = /^[A-HJ-NP-Z2-9]{8}$/.test(code);

if (valid) document.getElementById('code').textContent = `${code.slice(0, 4)}-${code.slice(4)}`;
document.getElementById(valid ? 'invite' : 'broken').hidden = false;
