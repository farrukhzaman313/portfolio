// ---------- Mobile nav toggle ----------
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in-view'));
}

// ---------- Hero terminal typewriter (home page only) ----------
const termBody = document.getElementById('termBody');
if (termBody) {
  const queryHTML =
`<span class="kw">SELECT</span>
    invoice_number,
    customer_name,
    invoice_amount,
    <span class="fn">CASE</span>
        <span class="kw">WHEN</span> is_posted = 1 <span class="kw">THEN</span> <span class="str">'Posted'</span>
        <span class="kw">ELSE</span> <span class="str">'Pending'</span>
    <span class="fn">END</span> <span class="kw">AS</span> posting_status
<span class="kw">FROM</span> invoices
<span class="kw">JOIN</span> employees <span class="kw">ON</span> invoices.created_by = employees.id
<span class="kw">WHERE</span> branch_id = 1;`;

  const plainLength = queryHTML.replace(/<[^>]+>/g, '').length;
  const typeEl = document.getElementById('termQuery');
  const cursorEl = document.getElementById('termCursor');
  const resultEl = document.getElementById('termResult');

  // Build a flat array of "tokens" (either a tag or a single char) so the
  // typewriter can reveal tagged HTML progressively without breaking markup.
  function buildRevealSteps(html) {
    const steps = [];
    let i = 0;
    while (i < html.length) {
      if (html[i] === '<') {
        const close = html.indexOf('>', i);
        steps.push(html.slice(i, close + 1));
        i = close + 1;
      } else {
        steps.push(html[i]);
        i++;
      }
    }
    return steps;
  }

  const steps = buildRevealSteps(queryHTML);
  let idx = 0;
  let acc = '';

  function typeNext() {
    if (idx < steps.length) {
      acc += steps[idx];
      typeEl.innerHTML = acc;
      idx++;
      // vary speed slightly, tags render instantly
      const delay = steps[idx - 1].length > 1 ? 0 : (Math.random() * 10 + 6);
      setTimeout(typeNext, delay);
    } else {
      setTimeout(showResult, 350);
    }
  }

  function showResult() {
    if (resultEl) resultEl.classList.add('show');
    if (cursorEl) cursorEl.style.display = 'none';
    setTimeout(restart, 5000);
  }

  function restart() {
    idx = 0;
    acc = '';
    typeEl.innerHTML = '';
    if (resultEl) resultEl.classList.remove('show');
    if (cursorEl) cursorEl.style.display = 'inline-block';
    setTimeout(typeNext, 600);
  }

  setTimeout(typeNext, 500);
}

// ---------- Contact form (static site: opens mail client) ----------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const status = document.getElementById('formStatus');

    if (!name || !email || !message) {
      status.textContent = '> error: please fill in all fields.';
      status.style.color = '#E5484D';
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:farrukhzaman469@gmail.com?subject=${subject}&body=${body}`;

    status.textContent = '> opening your email client...';
    status.style.color = '#4FD1C5';
  });
}
