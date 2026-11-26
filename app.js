const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const keys = s => esc(s).replace(/\b(?:Ctrl|Alt|Win|Shift)(?:\+(?:Shift|Esc|Tab|[A-Z0-9]\b))+|\bF(?:2|5|12)\b/g, '<kbd>$&</kbd>');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { alert('Save नहीं हुआ। Browser storage भर गया है या बंद है।'); return false; } };

let prog = load('cla_progress', { done: {}, exams: {}, name: '' });
let notes = load('cla_notes', {});
let custom = load('cla_admin', null) || window.CUSTOM;

// Base course + admin के बदलाव
function course() {
  const c = BASE.map(l => ({ ...l, lessons: l.lessons.map(x => custom.edits[x.id] || x) }));
  custom.added.forEach(x => c[x.level]?.lessons.push(x));
  return c;
}
const find = id => { for (const [i, l] of course().entries()) { const x = l.lessons.find(y => y.id === id); if (x) return [x, i]; } return []; };
const pct = l => l.lessons.length ? Math.round(100 * l.lessons.filter(x => prog.done[x.id]).length / l.lessons.length) : 0;
const bar = p => `<div class="bar"><i style="width:${p}%"></i></div><small>${p}% पूरा</small>`;
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const lessonLink = x => `<a class="card" href="#/lesson/${x.id}">${prog.done[x.id] ? '✅' : '▫️'} <b>${esc(x.hi)}</b><br><small>${esc(x.en)}</small></a>`;

function quizHTML(qs) {
  return qs.map((q, i) => `<div class="card" data-q="${i}"><b>${i + 1}. ${esc(q.q)}</b>${shuffle(q.options.map((o, k) => [o, k])).map(([o, k]) =>
    `<label class="opt"><input type="radio" name="q${i}" value="${k}">${esc(o)}</label>`).join('')}<div class="fb"></div></div>`).join('');
}
function check(qs) {
  let n = 0;
  qs.forEach((q, i) => {
    const v = document.querySelector(`input[name=q${i}]:checked`);
    const ok = v && +v.value === q.answer;
    n += ok ? 1 : 0;
    document.querySelector(`[data-q="${i}"] .fb`).innerHTML = ok ? '<span class="ok">सही</span>' : `<span class="bad">गलत</span> — सही उत्तर: ${esc(q.options[q.answer])}`;
  });
  return Math.round(100 * n / qs.length);
}

const views = {
  home() {
    const c = course(), all = c.flatMap(l => l.lessons);
    $('#app').innerHTML = `<h1>Zero से Professional Computer User</h1>${bar(pct({ lessons: all }))}
      <p>पढ़ें, Step-by-step करें, रोज़ अभ्यास करें, फिर Test दें।</p>` +
      c.map((l, i) => `<a class="card" href="#/level/${i}"><b>Level ${i + 1}: ${esc(l.title)}</b><br><small>${esc(l.sub)} · ${l.lessons.length} lessons</small>${bar(pct(l))}</a>`).join('');
  },
  level(i) {
    const l = course()[i]; if (!l) return views.home();
    $('#app').innerHTML = `<h1>Level ${+i + 1}: ${esc(l.title)}</h1>${bar(pct(l))}${l.lessons.map(lessonLink).join('')}
      <a class="btn" href="#/exam/${i}">Final Exam दें</a>`;
  },
  lesson(id) {
    const [x, i] = find(id); if (!x) return views.home();
    const list = course()[i].lessons, next = list[list.findIndex(y => y.id === id) + 1];
    const video = /^https?:\/\//.test(x.video) ? x.video : 'https://www.youtube.com/results?search_query=' + encodeURIComponent(x.en + ' tutorial in Hindi');
    $('#app').innerHTML = `<a href="#/level/${i}">← Level ${i + 1}</a><h1>${esc(x.hi)}<br><small>${esc(x.en)}</small></h1>
      <h2>1. Theory (समझें)</h2><div class="card">${keys(x.theory)}</div>
      <h2>2. Steps (करके देखें)</h2><ol class="steps">${x.steps.map(s => `<li class="card">${keys(s.text)}${/^(data:image\/|https?:\/\/)/.test(s.photo) ? `<br><img src="${esc(s.photo)}" alt="${esc(s.text)}">` : ''}</li>`).join('')}</ol>
      <h2>3. आज का अभ्यास</h2><div class="card">${keys(x.practice)}<label class="opt"><input type="checkbox" id="pr" ${prog.done[id] ? 'checked' : ''}>मैंने अभ्यास कर लिया</label></div>
      <p><a href="${esc(video)}" target="_blank" rel="noopener">▶ Video देखें</a></p>
      <h2>4. Chapter Test</h2>${quizHTML(x.quiz)}<button id="sub">जाँचें</button><p id="res"></p>
      <h2>मेरे Notes</h2><textarea id="note" rows="4">${esc(notes[id])}</textarea>
      ${next ? `<a class="btn" href="#/lesson/${next.id}">अगला Lesson →</a>` : `<a class="btn" href="#/exam/${i}">Final Exam →</a>`}`;
    $('#note').oninput = e => { notes[id] = e.target.value; save('cla_notes', notes); };
    $('#sub').onclick = () => {
      const s = check(x.quiz), pass = s >= 50 && $('#pr').checked;
      if (pass) { prog.done[id] = true; save('cla_progress', prog); }
      $('#res').textContent = `Score: ${s}%. ` + (pass ? 'Lesson पूरा हुआ।' : 'पूरा करने के लिए अभ्यास पर tick करें और कम से कम 50% लाएँ।');
    };
  },
  exam(i) {
    const l = course()[i]; if (!l) return views.home();
    const qs = shuffle(l.lessons.flatMap(x => x.quiz)).slice(0, 15);
    $('#app').innerHTML = `<h1>Level ${+i + 1} Final Exam</h1><p>${qs.length} सवाल। पास होने के लिए 70%।</p>${quizHTML(qs)}<button id="sub">Exam जमा करें</button><p id="res"></p>`;
    $('#sub').onclick = () => {
      const s = check(qs); $('#sub').disabled = true;
      if (s >= 70) { prog.exams[i] = { score: Math.max(s, prog.exams[i]?.score || 0), date: new Date().toLocaleDateString('en-IN') }; save('cla_progress', prog); }
      $('#res').innerHTML = `Score: ${s}%. ` + (s >= 70 ? '<a href="#/certificates">पास! Certificate देखें</a>' : 'दोबारा पढ़कर फिर कोशिश करें। <button onclick="route()">फिर से</button>');
    };
  },
  certificates() {
    const c = course(), got = Object.keys(prog.exams);
    $('#app').innerHTML = `<div class="noprint"><h1>Certificates</h1><label>आपका नाम<input id="nm" value="${esc(prog.name)}"></label></div>` +
      (got.length ? got.map(i => `<div class="noprint"><a class="btn" href="#/certificate/${i}">Level ${+i + 1}: ${esc(c[i].title)}</a></div>`).join('') : '<p>किसी Level का Final Exam पास करने पर Certificate यहाँ मिलेगा।</p>');
    $('#nm').oninput = e => { prog.name = e.target.value; save('cla_progress', prog); };
  },
  certificate(i) {
    const l = course()[i], e = prog.exams[i]; if (!l || !e) return views.certificates();
    $('#app').innerHTML = `<div class="cert"><h1>Course Completion Certificate</h1><p>Computer Learning Academy</p><h2>${esc(prog.name || '________')}</h2>
      <p>ने <b>Level ${+i + 1}: ${esc(l.title)}</b> की परीक्षा ${e.score}% अंकों से पास की।</p><p>दिनांक: ${esc(e.date)}</p></div><button class="noprint" onclick="print()">Print / PDF Save</button>`;
  },
  search() {
    $('#app').innerHTML = '<h1>Topic खोजें</h1><input id="s" placeholder="जैसे Excel, printer, SQL"><div id="r"></div>';
    $('#s').oninput = e => {
      const q = e.target.value.trim().toLowerCase();
      $('#r').innerHTML = !q ? '' : course().flatMap(l => l.lessons).filter(x => [x.hi, x.en, x.theory, x.practice, ...x.steps.map(s => s.text)].join(' ').toLowerCase().includes(q)).map(lessonLink).join('') || '<p>कुछ नहीं मिला। दूसरा शब्द लिखें।</p>';
    };
    $('#s').focus();
  },
  notes() {
    const ids = Object.keys(notes).filter(k => notes[k].trim() && find(k)[0]);
    $('#app').innerHTML = '<h1>मेरे Notes</h1>' + (ids.map(k => `<a class="card" href="#/lesson/${k}"><b>${esc(find(k)[0].hi)}</b><br>${esc(notes[k])}</a>`).join('') || '<p>किसी Lesson के नीचे Note लिखें, वह यहाँ दिखेगा।</p>');
  },
  admin(id) {
    const c = course();
    const [x, lv] = id ? find(id) : [];
    const v = x || { hi: '', en: '', theory: '', practice: '', video: '', steps: [{ text: '', photo: '' }], quiz: [] };
    let photos = v.steps.map(s => s.photo);
    $('#app').innerHTML = `<h1>Admin Panel</h1>
      <div class="card">यहाँ के बदलाव पहले <b>सिर्फ इसी Browser</b> में Save होते हैं। सब विद्यार्थियों तक पहुँचाने के लिए नीचे से <b>content.js Download</b> करके GitHub पर पुरानी file बदलें।</div>
      <label>Lesson चुनें<select id="pick"><option value="">+ नया Lesson</option>${c.map((l, i) => l.lessons.map(y => `<option value="${y.id}" ${y.id === id ? 'selected' : ''}>L${i + 1} · ${esc(y.hi)}</option>`).join('')).join('')}</select></label>
      <label>Level<select id="lv" ${x ? 'disabled' : ''}>${c.map((l, i) => `<option value="${i}" ${i === lv ? 'selected' : ''}>Level ${i + 1}: ${esc(l.title)}</option>`).join('')}</select></label>
      <label>हिंदी नाम<input id="hi" value="${esc(v.hi)}"></label><label>English नाम<input id="en" value="${esc(v.en)}"></label>
      <label>Theory<textarea id="th" rows="4">${esc(v.theory)}</textarea></label>
      <label>Steps (हर line एक step)<textarea id="st" rows="6">${esc(v.steps.map(s => s.text).join('\n'))}</textarea></label>
      <div id="ph"></div>
      <label>अभ्यास<textarea id="pc" rows="2">${esc(v.practice)}</textarea></label>
      <label>Video link (https://...)<input id="vd" value="${esc(v.video)}"></label>
      <label>Quiz (हर line: सवाल~सही उत्तर~गलत~गलत)<textarea id="qz" rows="4">${esc(v.quiz.map(q => [q.q, q.options[q.answer], ...q.options.filter((_, k) => k !== q.answer)].join('~')).join('\n'))}</textarea></label>
      <button id="sv">Save</button><button id="dl" class="alt">content.js Download</button>`;
    const lines = () => $('#st').value.split('\n').map(s => s.trim()).filter(Boolean);
    const drawPhotos = () => {
      $('#ph').innerHTML = lines().map((t, i) => `<div class="card">Step ${i + 1} की photo ${photos[i] ? '✅ <button class="alt" data-rm="' + i + '">हटाएँ</button>' : ''}<input type="file" accept="image/*" data-i="${i}"></div>`).join('');
      document.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { photos[b.dataset.rm] = ''; drawPhotos(); });
      document.querySelectorAll('[data-i]').forEach(f => f.onchange = async () => {
        if (!f.files[0]) return;
        const img = await createImageBitmap(f.files[0]), k = Math.min(1, 800 / img.width);
        const cv = Object.assign(document.createElement('canvas'), { width: img.width * k, height: img.height * k });
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        photos[f.dataset.i] = cv.toDataURL('image/jpeg', .7); drawPhotos();
      });
    };
    drawPhotos();
    $('#st').onchange = drawPhotos;
    $('#pick').onchange = e => location.hash = '#/admin/' + e.target.value;
    $('#sv').onclick = () => {
      const quiz = $('#qz').value.split('\n').filter(s => s.trim()).map(s => { const [q, ...o] = s.split('~').map(t => t.trim()); return { q, options: o.filter(Boolean), answer: 0 }; });
      if (!$('#hi').value.trim() || !lines().length || !quiz.length || quiz.some(q => q.options.length < 2)) return alert('हिंदी नाम, कम से कम 1 step और 1 सवाल (2 उत्तर के साथ) ज़रूरी है।');
      const item = { id: x ? x.id : 'c' + Date.now(), hi: $('#hi').value, en: $('#en').value, theory: $('#th').value, practice: $('#pc').value, video: $('#vd').value.trim(), steps: lines().map((t, i) => ({ text: t, photo: photos[i] || '' })), quiz };
      const next = JSON.parse(JSON.stringify(custom));
      const a = next.added.findIndex(y => y.id === item.id);
      if (a >= 0) next.added[a] = { ...item, level: next.added[a].level };
      else if (x) next.edits[item.id] = item;
      else next.added.push({ ...item, level: +$('#lv').value });
      if (save('cla_admin', next)) { custom = next; alert('Save हो गया'); location.hash = '#/admin/' + item.id; }
    };
    $('#dl').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['window.CUSTOM = ' + JSON.stringify(custom) + ';\n'], { type: 'text/javascript' }));
      a.download = 'content.js'; a.click();
    };
  }
};
function route() { const [, name = '', arg] = location.hash.split('/'); (views[name] || views.home)(arg); scrollTo(0, 0); }
addEventListener('hashchange', route);
route();
