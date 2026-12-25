const $ = id => document.getElementById(id), M = window.ME;
document.title = `${M.name} | ${M.role}`;
$('logo').textContent = M.role;
$('name').textContent = M.name;
$('intro').textContent = M.intro;
$('about').textContent = M.about;
$('status').textContent = (M.available ? 'Open to work, ' : '') + M.location;
$('skills').innerHTML = M.skills.map(s => `<li>${s}</li>`).join('');
$('timeline').innerHTML = M.timeline.map(t => `<p><strong>${t.what}</strong><br>${t.when}. ${t.note}</p>`).join('');
$('gh').href = M.github; $('li').href = M.linkedin;
if (M.cv) $('cv').href = M.cv; else $('cv').remove();

function show(type) {
  const types = ['All', ...new Set(M.projects.map(p => p.type))];
  $('filters').replaceChildren(...types.map(t => {
    const b = document.createElement('button');
    b.textContent = t; b.setAttribute('aria-pressed', t === type); b.onclick = () => show(t);
    return b;
  }));
  $('projects').replaceChildren(...M.projects.filter(p => type === 'All' || p.type === type).map(p => {
    const b = document.createElement('button');
    b.className = 'row'; b.innerHTML = `<strong>${p.title}</strong>${p.summary}`;
    b.onclick = () => {
      $('project').innerHTML = `<h2>${p.title}</h2><p>${p.details}</p><p>Built with ${p.stack}</p>
        ${p.demo ? `<a href="${p.demo}" target="_blank">Live demo</a> ` : ''}${p.code ? `<a href="${p.code}" target="_blank">Source code</a>` : ''}
        <form method="dialog"><button>Close</button></form>`;
      $('project').showModal();
    };
    return b;
  }));
}
show('All');

const root = document.documentElement;
root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const flip = () => root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
const copy = async () => {
  try { await navigator.clipboard.writeText(M.email); $('copy').textContent = 'Email copied'; }
  catch { $('copy').textContent = M.email; }
};
$('theme').onclick = flip; $('copy').onclick = copy;

// Command menu
const commands = {
  'See projects': () => location.hash = 'work',
  'Send a message': () => location.hash = 'contact',
  'Copy email address': copy,
  'Switch light or dark theme': flip,
  'Open GitHub': () => window.open(M.github, '_blank')
};
function list() {
  $('list').replaceChildren(...Object.keys(commands).filter(k => k.toLowerCase().includes($('q').value.toLowerCase())).map(k => {
    const b = document.createElement('button');
    b.textContent = k; b.onclick = () => { $('cmd').close(); commands[k](); };
    return b;
  }));
}
const openCmd = () => { if ($('cmd').open) return; $('q').value = ''; list(); $('cmd').showModal(); };
$('openCmd').onclick = openCmd;
$('q').oninput = list;
$('q').onkeydown = e => { if (e.key === 'Enter') $('list').firstChild?.click(); };
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); } });

$('form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target, button = form.querySelector('.btn');
  button.disabled = true; $('result').textContent = 'Sending…';
  try {
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (!r.ok) throw new Error();
    form.reset(); $('result').textContent = 'Message sent. Thank you!';
  } catch {
    $('result').textContent = `The message wasn’t sent. Please email ${M.email} instead.`;
  }
  button.disabled = false;
};
