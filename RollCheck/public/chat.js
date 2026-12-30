import {topics, links, answerFor} from './faq.js';

const labels = {
  en: {
    title:'Voter help', close:'Close chat', send:'Send question', input:'Ask a voter ID question…',
    intro:'Hi! I can help with voter ID and registration. Pick a question or type your own in English or हिन्दी.',
    all:'All topics', back:'Back to chat', clear:'Clear chat',
    privacy:'Chat stays on this device. Leave out ID numbers and OTPs.',
    hello:'Hello! What would you like help with?',
    thanks:'You’re welcome! You can ask another question below.',
    sensitive:'Please leave out personal numbers. For your own record, use ECI’s secure search. You can ask me a general question here.',
    unknown:'I couldn’t match that to a voter FAQ. Try a topic below, or call the Election Commission helpline on 1950 for your specific case.'
  },
  hi: {
    title:'मतदाता सहायता', close:'चैट बंद करें', send:'सवाल भेजें', input:'वोटर आईडी के बारे में पूछें…',
    intro:'नमस्ते! मैं वोटर आईडी और पंजीकरण से जुड़े सवालों में मदद कर सकता हूँ। नीचे सवाल चुनें या हिन्दी या English में लिखें।',
    all:'सभी विषय', back:'चैट पर लौटें', clear:'चैट मिटाएँ',
    privacy:'चैट इसी डिवाइस पर रहती है। पहचान नंबर और OTP न लिखें।',
    hello:'नमस्ते! आपको किस बारे में मदद चाहिए?',
    thanks:'आपका स्वागत है! आप नीचे दूसरा सवाल पूछ सकते हैं।',
    sensitive:'कृपया निजी नंबर न लिखें। अपने रिकॉर्ड के लिए ECI की खोज का उपयोग करें। यहाँ आप सामान्य सवाल पूछ सकते हैं।',
    unknown:'इस सवाल का जवाब नहीं मिला। नीचे कोई विषय चुनें या अपने मामले में मदद के लिए चुनाव आयोग की हेल्पलाइन 1950 पर कॉल करें।'
  }
};
const byId = id => document.getElementById('chat-'+id);
const dialog = document.getElementById('chat');
const input = byId('input'), log = byId('log'), choices = byId('choices'), scroll = byId('scroll');
const popular = ['missing','register','correct','status','download'];
let lang, languageChosen, expanded, lastTopic;

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function showChoices() {
  const ids = expanded ? Object.keys(topics) : topics[lastTopic]?.next || popular;
  choices.replaceChildren();
  for (const id of ids) {
    const button = element('button', topics[id][lang][0]);
    button.type = 'button';
    button.onclick = () => reply(id);
    choices.append(button);
  }
  byId('topics').textContent = labels[lang][expanded ? 'back' : 'all'];
  byId('topics').setAttribute('aria-expanded', String(expanded));
  byId('clear').hidden = !log.childElementCount && !expanded;
}

function showLatest() {
  // Keep the beginning of long answers visible even with a phone keyboard open.
  const turn = log.lastElementChild;
  if (expanded) scroll.scrollTop = choices.offsetTop - 12;
  else if (!turn) scroll.scrollTop = 0;
  else scroll.scrollTop = (turn.offsetHeight > scroll.clientHeight ? turn.lastElementChild : turn).offsetTop - 12;
}

function setLanguage(next) {
  lang = next;
  dialog.lang = lang;
  const copy = labels[lang];
  for (const id of ['title','intro','clear','privacy']) byId(id).textContent = copy[id];
  for (const id of ['close','send','input']) byId(id).setAttribute('aria-label',copy[id]);
  input.placeholder = copy.input;
  byId('language').lang = lang === 'en' ? 'hi' : 'en';
  byId('language').textContent = lang === 'en' ? 'हिन्दी' : 'English';
  for (const turn of log.children) renderTurn(turn);
  showChoices();
  showLatest();
}

function renderTurn(turn) {
  const id = turn.dataset.topic;
  const topic = topics[id];
  const answer = element('div', topic ? topic[lang][1] : labels[lang][id], 'chat-answer');
  const actions = topic?.links || (id === 'unknown' ? ['call','portal'] : id === 'sensitive' ? ['search'] : []);
  if (actions.length) {
    const refs = element('div', '', 'chat-links');
    for (const key of actions) {
      const [url, en, hi] = links[key];
      const link = element('a', (lang === 'en' ? en : hi) + (key === 'call' ? '' : ' ↗'));
      link.href = url;
      if (key !== 'call') {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      refs.append(link);
    }
    answer.append(refs);
  }
  turn.replaceChildren();
  if (id !== 'sensitive') turn.append(element('p',turn.dataset.question || topic[lang][0],'chat-question'));
  turn.append(answer);
}

function reply(id, question) {
  expanded = false;
  lastTopic = id;
  const turn = document.createElement('div');
  turn.dataset.topic = id;
  if (question && id !== 'sensitive') turn.dataset.question = question;
  renderTurn(turn);
  log.append(turn);
  if (log.childElementCount > 30) log.firstElementChild.remove();
  showChoices();
  if (document.activeElement !== input) scroll.focus({preventScroll:true});
  showLatest();
}

function clearChat() {
  input.value = '';
  log.replaceChildren();
  expanded = false;
  lastTopic = null;
  showChoices();
  scroll.scrollTop = 0;
}

byId('form').onsubmit = event => {
  event.preventDefault();
  const question = input.value.trim();
  input.value = '';
  if (!question) return;
  if (!languageChosen && /[\u0900-\u097f]/.test(question) && lang !== 'hi') setLanguage('hi');
  const sensitive = /(?:[0-9०-९][\s.-]*){5}|(?:otp|ओटीपी)\D{0,8}[0-9०-९]{4}|\S+@\S+/i.test(question);
  reply(sensitive ? 'sensitive' : answerFor(question, lastTopic), question);
};
byId('language').onclick = () => {
  languageChosen = true;
  setLanguage(lang === 'hi' ? 'en' : 'hi');
};
byId('topics').onclick = () => {
  expanded = !expanded;
  showChoices();
  showLatest();
  choices.firstElementChild.focus({preventScroll:true});
};
byId('clear').onclick = () => {
  clearChat();
  scroll.focus();
};
byId('close').onclick = () => dialog.close();
dialog.onclose = clearChat;
window.addEventListener('pagehide', () => {
  if (dialog.open) dialog.close();
});
function openChat() {
  languageChosen = false;
  setLanguage(document.documentElement.lang);
  dialog.showModal();
}
byId('open').onclick = openChat;
dialog.addEventListener('voterhelp', event => {
  openChat();
  reply(event.detail === 'deleted' ? 'deleted' : 'missing');
});
byId('open').parentElement.hidden = false;
