const app = document.querySelector('#app');
const paths = {
  chat:'M21 11a9 8 0 0 1-13 7l-6 3 2-6A9 8 0 1 1 21 11ZM8 10h8m-8 4h5',
  hand:'M8 13 4 6a1.5 1.5 0 0 1 3-1l3 5-3-7a1.5 1.5 0 0 1 3-1l3 7-2-6a1.5 1.5 0 0 1 3-1l3 8-1-4a1.5 1.5 0 0 1 3-1l2 8a7 7 0 0 1-11 8l-7-7q-1-4 2-2l4 3',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 2m0 3v.2',
  health:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  food:'M2 12h20q-2 9-10 9T2 12ZM7 9q2-2 0-5m5 5q2-2 0-6m5 6q2-2 0-5',
  cart:'M2 3h3l3 13h11l3-10H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  family:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-6 8-6t8 6M17 5q6 3 0 7m2 4q3 1 3 5',
  numbers:'M4 8h17M3 16h17M10 3 6 21M18 3l-4 18',
  calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h3',
  body:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M3 9l9 2 9-2m-9 2v4l-5 7m5-7 5 7',
  house:'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  plus:'M2 7h12M1 14h12M7 3 4 19M13 3l-3 16m5-3h8m-4-4v8',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14',
  back:'M21 12H3m7-7-7 7 7 7', yes:'M4 12l5 5L20 6', no:'M6 6l12 12M6 18 18 6'
};
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  svg.innerHTML = '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="'+paths[name]+'"/>';
  return svg;
}
function el(tag, cls='', text='') {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
}
function button(label, action, cls='', pressed) {
  const b = el('button',cls,label);
  b.onclick = action;
  if (pressed !== undefined) toggle(b,pressed);
  return b;
}
function toggle(b,active) {
  b.classList.toggle('on',active);
  b.setAttribute('aria-pressed',active);
}
function get(key) { try {return localStorage.getItem(key)} catch {} }
function save(key,value) { try {localStorage.setItem(key,value)} catch {} }
let lang = get('lang') || 'both';
let slow = get('slow') !== '0';
const root = document.documentElement;
root.classList.toggle('big',!!get('big'));
const languages = {fr:'បារាំង',en:'អង់គ្លេស',both:'ទាំងពីរ'};
const codes = () => lang==='both' ? ['fr','en'] : [lang];
const audio = el('div','audio');
audio.setAttribute('role','status');
function say(text,code) {
  const error = () => audio.textContent = 'មិនអាចបញ្ចេញសំឡេងបានទេ';
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return error();
  speechSynthesis.cancel();
  audio.textContent = '';
  const u = new SpeechSynthesisUtterance(text.replace('…',''));
  u.lang = code==='fr' ? 'fr-FR' : 'en-GB';
  u.rate = slow ? .65 : .95;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v=>v.lang===u.lang) || voices.find(v=>v.lang.startsWith(code));
  if (voice) u.voice = voice;
  u.onerror = e => {if (!['canceled','interrupted'].includes(e.error)) error()};
  speechSynthesis.speak(u);
}
function phrases(container,items) {
  for (const [km,fr,en] of items) {
    const card = el('article');
    card.append(el('div','km',km));
    for (const code of codes()) {
      const text = code==='fr' ? fr : en;
      const b = button('',()=>say(text,code),'say '+code);
      b.lang = code;
      b.append(icon('sound'),el('span','',text),el('small','',code.toUpperCase()));
      card.append(b);
    }
    container.append(card);
  }
}
const all = T.flatMap(t=>t[2].map(s=>s.split('|')));
function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'\u200b]/g,'').trim();
}
function home() {
  app.className = '';
  audio.textContent = '';
  const hero = el('header');
  const art = el('img');
  art.src = 'skyline.svg';
  art.alt = '';
  hero.append(art,el('h1','',document.title),el('small','',T.length+' ប្រធានបទ · '+all.length+' ពាក្យ និងឃ្លា'));
  const modes = el('div','row');
  for (const [key,label] of Object.entries(languages)) {
    modes.append(button(label,()=>{
      lang = key;
      save('lang',key);
      [...modes.children].forEach(b=>toggle(b,b.textContent===label));
      render();
    },'',lang===key));
  }
  const tools = el('div','row');
  const field = el('label','search');
  const input = el('input');
  input.type = 'search';
  input.placeholder = 'ស្វែងរកពាក្យ ឬឃ្លា';
  input.setAttribute('aria-label',input.placeholder);
  input.oninput = render;
  field.append(icon('search'),input);
  const size = button('Aa',()=>{
    const big = root.classList.toggle('big');
    toggle(size,big);
    save('big',big?'1':'');
  },'size',root.classList.contains('big'));
  size.setAttribute('aria-label','អក្សរធំ / តូច');
  tools.append(field,size);
  const heading = el('h2');
  heading.setAttribute('aria-live','polite');
  const results = el('div');
  app.replaceChildren(hero,modes,tools,audio,heading,results);
  function render() {
    const term = normalize(input.value);
    results.replaceChildren();
    results.className = term ? '' : 'grid';
    if (term) {
      const matches = all.filter(p=>p.some((s,i)=>
        (!i || lang==='both' || lang===(i===1?'fr':'en')) && normalize(s).includes(term)));
      heading.textContent = matches.length ? 'លទ្ធផល ('+matches.length+')' : 'រកមិនឃើញ';
      phrases(results,matches);
      return;
    }
    heading.textContent = 'ជ្រើសរើសប្រធានបទ';
    T.forEach(([name,title,items],i)=>{
      const b = button('',()=>location.hash='topic-'+i);
      const tile = el('span','tile');
      tile.append(icon(name));
      b.append(tile,el('span','',title),el('small','',items.length+' ពាក្យ និងឃ្លា'));
      results.append(b);
    });
  }
  render();
}
function shuffle(items) {
  const copy = items.slice();
  for (let i=copy.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}
function lesson([,title,items]) {
  const list = items.map(s=>s.split('|'));
  app.className = 'lesson';
  const back = button('ត្រឡប់ក្រោយ',()=>location.hash='','back');
  back.prepend(icon('back'));
  const modes = el('div','row');
  const learn = button('រៀន',()=>open(false),'',true);
  const play = button('លេងសំណួរ',()=>open(true),'',false);
  const speed = button('យឺត',()=>{
    slow = !slow;
    save('slow',slow?'1':'0');
    toggle(speed,slow);
  },'',slow);
  speed.prepend(icon('clock'));
  modes.append(learn,play,speed);
  const content = el('section');
  app.replaceChildren(back,el('h1','',title),modes,audio,content);
  function open(quiz) {
    toggle(learn,!quiz);
    toggle(play,quiz);
    content.replaceChildren();
    if (quiz) round(list);
    else phrases(content,list);
  }
  function round(pool) {
    const deck = shuffle(pool);
    const missed = [];
    let index = 0;
    function ask() {
      content.replaceChildren();
      scrollTo(0,0);
      if (index===deck.length) {
        const summary = el('article');
        summary.append(el('h2','', 'ពិន្ទុ '+(index-missed.length)+' / '+index));
        if (missed.length) summary.append(button('រំលឹកសំណួរដែលខុស ('+missed.length+')',()=>round(missed),'next'));
        summary.append(button('លេងម្តងទៀត',()=>round(list),'ans'));
        content.append(summary);
        summary.querySelector('button').focus({preventScroll:true});
        return;
      }
      const right = deck[index];
      const code = shuffle(codes())[0];
      const column = code==='fr'?1:2;
      const progress = el('progress');
      progress.max = deck.length;
      progress.value = index+1;
      progress.setAttribute('aria-label','សំណួរ');
      const question = el('article');
      question.tabIndex = -1;
      question.append(el('small','', 'សំណួរ '+(index+1)+' / '+deck.length+' · ជាភាសា'+languages[code]+'?'),el('div','km',right[0]));
      content.append(progress,question);
      question.focus({preventScroll:true});
      const feedback = el('div','feedback');
      feedback.setAttribute('role','status');
      const others = shuffle(list.filter(p=>p!==right)).slice(0,2);
      let first = true;
      for (const p of shuffle([right,...others])) {
        const b = button(p[column],()=>{
          say(p[column],code);
          const correct = p===right;
          b.classList.add(correct?'ok':'no');
          b.append(icon(correct?'yes':'no'));
          b.disabled = true;
          if (!correct) {
            if (first) missed.push(right);
            first = false;
            feedback.textContent = 'ព្យាយាមម្តងទៀត';
            return;
          }
          content.querySelectorAll('.ans').forEach(answer=>answer.disabled=true);
          feedback.textContent = 'ល្អណាស់!';
          const next = button(index+1===deck.length?'មើលពិន្ទុ':'បន្ទាប់',()=>{index++; ask()},'next');
          content.append(next);
          next.focus();
        },'ans');
        b.lang = code;
        content.append(b);
      }
      content.append(feedback);
    }
    ask();
  }
  open(false);
}
function route() {
  window.speechSynthesis?.cancel();
  audio.textContent = '';
  const match = /^#topic-(\d+)$/.exec(location.hash);
  if (match && T[match[1]]) lesson(T[match[1]]);
  else home();
  scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
