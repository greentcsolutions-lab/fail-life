// Fail Life game logic. Text, storylines and tables live in content.js.
import { FAIL, BIZ_OP_FAIL, DAY_END, SOCIAL_POSTS, CAST, REACT, AREAS, CAREER, PAY, MAX, STAGE_MSG, PROMO_FAIL, DATE_FAIL, WEIGHT, DISASTERS, DUMB, EVENTS, STARTERS, ITEMS, SETS, SCAVENGE, TIPS, ENDINGS } from './content.js';
// special skill outcome handled in code (biz op drain)

// Social media style posts

let state = {
  hope: 100,
  stress: 10,
  money: 42,
  day: 1,
  actionsLeft: 3,
  attempts: 0,
  alive: true,
  postCount: 0,
  hadSuccessToday: false,   // job or biz brief win
  carryOver: false          // rare residual from yesterday's success
};

const hopeEl = document.getElementById('hopeVal');
const stressEl = document.getElementById('stressVal');
const moneyEl = document.getElementById('moneyVal');
const dayEl = document.getElementById('dayVal');
const actionsLeftEl = document.getElementById('actionsLeftVal');
const hopeBar = document.getElementById('hopeBar');
const stressBar = document.getElementById('stressBar');
const logEl = document.getElementById('log');
const timelineEl = document.getElementById('timeline');
const attemptEl = document.getElementById('attemptCount');
const endDayBtn = document.getElementById('endDayBtn');
const gameOver = document.getElementById('gameOver');
const overMsg = document.getElementById('overMsg');
const overStats = document.getElementById('overStats');
const restartBtn = document.getElementById('restartBtn');
const actionButtons = document.querySelectorAll('button.action');

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function writeLog(text, type = 'fail') {
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  const time = document.createElement('div');
  time.className = 'log-time';
  time.textContent = `Day ${state.day}`;
  const body = document.createElement('div');
  if (type === 'fail') body.className = 'log-fail';
  else if (type === 'day') body.className = 'log-day';
  else body.className = 'log-neutral';
  body.textContent = text;
  entry.appendChild(time);
  entry.appendChild(body);
  logEl.prepend(entry);
  while (logEl.children.length > 40) {
    logEl.removeChild(logEl.lastChild);
  }
}

function addSocialPost(force = false, custom, at = state.clock) {
  if (!state.alive && !force) return;

  const post = custom || freshPost();
  state.postCount++;

  const el = document.createElement('div');
  el.className = 'post';

  const age = state.clock - at;
  const likes = rnd(25) + 2 + Math.floor(age / 4);
  const comments = rnd(5) + Math.floor(age / 30);
  el.dataset.t = at;
  el.dataset.likes = likes;
  el.dataset.comments = comments;
  const timeLabel = ago(age);

  el.innerHTML = `
    <div class="post-meta">
      <div class="avatar">${post.avatar}</div>
      <div>
        <span class="post-user">${post.user}</span>
        <span class="post-handle">${post.handle}</span>
      </div>
      <div class="post-time">${timeLabel}</div>
    </div>
    <div class="post-text">${post.text}</div>
    <div class="post-stats">
      <span class="likes">${likes} likes</span>
      <span class="replies">${comments} replies</span>
    </div>
  `;

  // insert at the very top so newest is always first
  if (timelineEl.firstChild) {
    timelineEl.insertBefore(el, timelineEl.firstChild);
  } else {
    timelineEl.appendChild(el);
  }
  // drop oldest from the bottom if too many
  while (timelineEl.children.length > 25) {
    timelineEl.removeChild(timelineEl.lastChild);
  }
  timelineEl.scrollTop = 0;
}

function drawStats() {
  hopeEl.textContent = Math.max(0, Math.round(state.hope));
  stressEl.textContent = Math.min(100, Math.round(state.stress));
  moneyEl.textContent = '$' + Math.max(0, Math.round(state.money));
  dayEl.textContent = state.day;
  actionsLeftEl.textContent = state.actionsLeft;
  hopeBar.style.width = Math.max(0, state.hope) + '%';
  stressBar.style.width = Math.min(100, state.stress) + '%';
  attemptEl.textContent = state.attempts + ' attempt' + (state.attempts === 1 ? '' : 's');

  const canAct = state.alive && state.actionsLeft > 0;
  actionButtons.forEach(btn => btn.disabled = !canAct);
  endDayBtn.disabled = !state.alive || state.actionsLeft >= dayActions();
}

function attempt(type) {
  if (!state.alive || state.actionsLeft <= 0) return;

  state.actionsLeft--;
  state.attempts++;

  // ----- JOB -----
  if (type === 'job') {
    // slightly higher chance if carry-over from yesterday
    const chance = state.carryOver ? 0.55 : 0.38;
    const gotWork = Math.random() < chance;

    if (gotWork) {
      const pay = 45 + Math.floor(Math.random() * 50);
      const msg = rand(FAIL.jobWorked);
      addLog(msg, 'fail');
      addLog(`You were paid $${pay} for the day before it ended.`, 'neutral');

      state.money += pay;
      state.hope += 4 + Math.random() * 5;
      state.stress = Math.max(0, state.stress - (6 + Math.random() * 5));
      state.hope -= failHope(3 + Math.random() * 4);
      state.hadSuccessToday = true;
      state.carryOver = false;
    } else {
      const msg = rand(FAIL.jobReject);
      addLog(msg, 'fail');
      state.hope -= failHope(4 + Math.random() * 5);
      state.stress += failStress(4 + Math.random() * 5);
      if (Math.random() < 0.25) {
        state.money -= Math.floor(Math.random() * 10) + 2;
      }
    }

  // ----- SIDE HUSTLE (very low success chance) -----
  } else if (type === 'biz') {
    const chance = state.carryOver ? 0.18 : 0.09; // very low
    const gotWork = Math.random() < chance;

    if (gotWork) {
      const pay = 25 + Math.floor(Math.random() * 60);
      const msg = rand(FAIL.bizWorked);
      addLog(msg, 'fail');
      addLog(`You made $${pay} before it fell apart.`, 'neutral');

      state.money += pay;
      state.hope += 5 + Math.random() * 6;
      state.stress = Math.max(0, state.stress - (5 + Math.random() * 4));
      state.hope -= failHope(4 + Math.random() * 5); // still stings
      state.hadSuccessToday = true;
      state.carryOver = false;
    } else {
      const msg = rand(FAIL.bizReject);
      addLog(msg, 'fail');
      state.hope -= failHope(4 + Math.random() * 5);
      state.stress += failStress(4 + Math.random() * 5);
      if (Math.random() < 0.4) {
        state.money -= Math.floor(Math.random() * 20) + 5;
      }
    }

  // ----- LEARN A SKILL (includes expensive biz-op trap) -----
  } else if (type === 'skill') {
    // ~10% chance of the brutal money-drain outcome if you have enough cash
    if (state.money >= 20 && Math.random() < 0.10) {
      const cost = Math.ceil(state.money * 0.95);
      state.money = Math.max(0, state.money - cost);
      addLog(BIZ_OP_FAIL, 'fail');
      addLog(`They took $${cost}. No refund.`, 'neutral');
      state.hope -= failHope(8 + Math.random() * 7);
      state.stress += failStress(8 + Math.random() * 6);
    } else {
      const msg = rand(FAIL.skill);
      addLog(msg, 'fail');
      state.hope -= failHope(4 + Math.random() * 5);
      state.stress += failStress(4 + Math.random() * 5);
      if (Math.random() < 0.3) {
        state.money -= Math.floor(Math.random() * 12) + 3;
      }
    }

  // ----- everything else -----
  } else {
    const msg = rand(FAIL[type]);
    addLog(msg, 'fail');
    state.hope -= failHope(4 + Math.random() * 5);
    state.stress += failStress(4 + Math.random() * 5);
    if (Math.random() < 0.35) {
      state.money -= Math.floor(Math.random() * 15) + 4;
    }
  }

  // social media often updates after you act
  if (Math.random() < 0.55) {
    addSocialPost();
  }

  if (state.hope <= 0) {
    endGame();
    return;
  }

  if (state.actionsLeft === 0) {
    advanceDay();
  } else {
    updateUI();
  }
}

function rollOverDay() {
  addLog(rand(DAY_END), 'day');

  // rare carry-over of yesterday's success (<5%)
  if (state.hadSuccessToday && Math.random() < 0.045) {
    state.carryOver = true;
    addLog("Something from yesterday hasn't completely died yet. Maybe today...", 'neutral');
  } else {
    state.carryOver = false;
  }
  state.hadSuccessToday = false;

  state.day++;
  state.actionsLeft = 3;
  state.money = Math.max(0, state.money - (2 + Math.floor(Math.random() * 4)));
  state.stress = Math.min(100, state.stress + 2 + Math.random() * 3);
  state.hope = Math.max(0, state.hope - (3 + Math.random() * 3));

  if (state.stress > 70) {
    state.hope -= 5;
  }

  // new day brings more other people's wins
  addSocialPost();
  if (Math.random() < 0.65) addSocialPost();

  if (state.hope <= 0) {
    endGame();
    return;
  }

  updateUI();
}

function endDayEarly() {
  if (!state.alive || state.actionsLeft >= dayActions()) return;
  state.hope -= 5 * state.actionsLeft; // quitting early costs Hope
  state.actionsLeft = 0;
  if (state.hope <= 0) endGame(); else advanceDay();
}

function finishRun() {
  state.alive = false;
  state.hope = 0;
  updateUI();

  const lines = [
    `You lasted ${state.day} days.`,
    `You tried ${state.attempts} times.`,
    `Final money: $${Math.round(state.money)}.`,
    `Final stress: ${Math.round(state.stress)}.`
  ];
  overStats.innerHTML = lines.map(l => `<div>${l}</div>`).join('');
  overMsg.textContent = state.attempts < 6
    ? "You barely even tried. That might be the real failure."
    : "Hope hit zero. You stopped trying.";
  gameOver.classList.add('show');
}

function startRun() {
  state = {
    hope: 100,
    stress: 10,
    money: 42,
    day: 1,
    actionsLeft: 3,
    attempts: 0,
    alive: true,
    postCount: 0,
    clock: 360, // timeline clock, in minutes
    hadSuccessToday: false,
    carryOver: false
  };
  logEl.innerHTML = '';
  timelineEl.innerHTML = '';
  gameOver.classList.remove('show');
  addLog("You wake up. Today might be different. (It will not be.)", 'neutral');
  // seed a few posts so the timeline isn't empty
  addSocialPost(true, undefined, state.clock - 300);
  addSocialPost(true, undefined, state.clock - 120);
  addSocialPost(true);
  timelineEl.scrollTop = 0;
  updateUI();
}

// ===== v0.0.10: real wins, rent, life events =====

// Losing a job or a partner means starting over, not one step back.
function resetArea(k) {
  state.lv[k] = 0;
  state.miss[k] = 0;
  if (k === 'date') state.steadySince = 0;
}

function apply(fx) {
  state.hope = Math.min(100, state.hope + (fx.h || 0));
  state.money = Math.max(0, state.money + (fx.m || 0));
  state.stress = clamp(state.stress + (fx.s || 0));
  if (fx.rent) state.rent += fx.rent;
  if (fx.down && state.lv[fx.down] > 0) { if (fx.down === 'job' || fx.down === 'date') resetArea(fx.down); else state.lv[fx.down]--; }
  if (fx.up && !(fx.up === 'date' && state.lv.date >= 2)) win(fx.up); // no skipping to marriage
}

const rentEl = document.getElementById('rentVal');
const builtEl = document.getElementById('builtVal');
const eventBox = document.getElementById('eventModal');
const eventText = document.getElementById('eventText');
const eventChoices = document.getElementById('eventChoices');
let pending = false;
let busy = false;  // a day is changing
let quiet = false; // no events on a lost day
const rnd = n => Math.floor(Math.random() * n);
const clamp = n => Math.max(0, Math.min(100, n));

function post(who, text) {
  addSocialPost(false, { ...CAST[who], text });
}

function win(type) {
  state.hope = Math.min(100, state.hope + 12);
  state.miss[type] = 0;
  if (type === 'skill') { state.unspent++; return; }
  if (state.lv[type] >= MAX[type]) return;
  state.lv[type]++;
  let msg = AREAS[type].win;
  if (type === 'job') msg = `Hired or promoted: ${CAREER[state.lv.job - 1]}.`;
  if (type === 'date') msg = STAGE_MSG[state.lv.date - 1];
  if (type === 'date' && state.lv.date === 3) state.steadySince = state.day;
  addLog(msg, 'day');
  post(...AREAS[type].post);
}

function payRent() {
  const due = Math.max(0, state.rent - bonus().rentCut) + state.next.rent;
  state.next.rent = 0;
  if (state.money >= due) {
    state.money -= due;
    addLog(`Rent paid: $${due}. You are briefly a functioning adult.`, 'neutral');
  } else if (consumeItem('overdraft')) {
    addLog('Your Overdraft Coupon covers the rent. Barely.', 'neutral');
  } else if (state.lv.family > 0) {
    state.lv.family--;
    addLog('Rent bounces. Mom covers it, and mentions Brayden.', 'neutral');
  } else if (++state.strikes >= 2) {
    endGame('Evicted. Your plant is on the curb with you.');
    return;
  } else {
    state.money = 0;
    state.hope -= 15;
    state.stress = clamp(state.stress + 20);
    addLog('You are short on rent. One more miss and you are out.');
    post(...REACT.rent);
  }
  state.rentDay += 5;
  state.rent = state.house ? 40 : Math.min(150, state.rent + 10);
}

function burnout() {
  pending = true;
  eventText.textContent = 'BURNOUT. Stress hit 100. You lose a full day.';
  eventChoices.innerHTML = '';
  const b = document.createElement('button');
  b.className = 'ctrl';
  b.textContent = 'Lie on the floor';
  b.onclick = () => {
    const midDay = state.actionsLeft < dayActions(); // also forfeit the rest of today
    pending = false;
    eventBox.classList.remove('show');
    state.stress = 50;
    state.hope -= 10;
    addLog('Burnout. You spend a whole day staring at the ceiling.');
    const owned = Object.keys(AREAS).filter(k => state.lv[k] > 0);
    if (owned.length) {
      const k = rand(owned);
      state.lv[k]--;
      addLog(`While you were gone, you lost progress: ${AREAS[k].label}`);
    }
    post(...REACT.meltdown);
    if (midDay) { quiet = true; advanceDay(); quiet = false; }
    if (state.alive) advanceDay();
  };
  eventChoices.appendChild(b);
  eventBox.classList.add('show');
}

function choose({ label, result, fx = {}, next }) {
  const question = eventText.textContent;
  let outcome = result;
  pending = false;
  eventBox.classList.remove('show');
  addLog(result, 'neutral');
  apply(fx);
  if (fx.roll) {
    const { skill, pass: yes, passFx: yesFx, fail: no, failFx: noFx } = fx.roll;
    const passed = Math.random() < 0.3 + 0.14 * (state.sk[skill] + bonus()[skill]);
    outcome = passed ? yes : no;
    addLog(outcome, passed ? 'neutral' : 'fail');
    apply(passed ? yesFx : noFx);
  }
  if (DUMB[label]) note(DUMB[label], `${question} You chose “${label}.” ${outcome}`);
  if (fx.bluff) {
    if (state.sk.int + bonus().int > 0) win('job');
    else { state.hope -= 10; addLog('It was not a pivot table.'); }
  }
  if (fx.post) post('mike', fx.post);
  if (next) state.queue.push({ day: state.day + 1, id: next });
  if (state.hope <= 0) endGame();
  else updateUI();
}

function nextEvent() {
  const due = state.queue.findIndex(q => q.day <= state.day);
  let id;
  if (due >= 0) {
    id = state.queue.splice(due, 1)[0].id;
  } else {
    const fresh = STARTERS.filter(k => !state.seen.includes(k) && (!EVENTS[k].need || EVENTS[k].need(state)));
    const linked = fresh.filter(k => EVENTS[k].area && state.day - (state.last[EVENTS[k].area] ?? -99) <= 2);
    const wild = fresh.filter(k => !EVENTS[k].area);
    const pool = linked.length && (Math.random() < 0.75 || !wild.length) ? linked : wild;
    if (!pool.length || Math.random() > (pool === linked ? 0.8 : 0.4)) return;
    id = rand(pool);
    state.seen.push(id);
  }
  pending = true;
  eventText.textContent = EVENTS[id].text;
  eventChoices.innerHTML = '';
  EVENTS[id].choices.forEach(choice => {
    const b = document.createElement('button');
    b.className = 'ctrl';
    b.textContent = choice.label;
    b.onclick = () => choose(choice);
    eventChoices.appendChild(b);
  });
  eventBox.classList.add('show');
}

const goalsEl = document.getElementById('goals');
const skillEl = document.getElementById('skillVal');
const houseBtn = document.querySelector('[data-act="house"]');
const yearDone = () => state.day - state.steadySince >= 12; // 1 game year = 12 days

function odds(type) {
  let chance = 0.05;
  if (type === 'job') chance = [.14, .10, .07, .05, .035][state.lv.job];
  if (type === 'date') chance = [.16, .11, .08, .06][state.lv.date];
  if (type === 'skill') chance = 0.15;
  const [c, i, t] = WEIGHT[type];
  const b = bonus();
  const total = chance + 0.025 * (state.miss[type] || 0) + c * (state.sk.cha + b.cha) + i * (state.sk.int + b.int) + t * (state.sk.str + b.str) + (b.odds[type] || 0) + (b.odds.all || 0);
  return Math.max(0.01, Math.min(0.95, total));
}

function modal(text, buttons, title = 'LIFE HAPPENS') {
  pending = true;
  eventTitle.textContent = title;
  eventText.textContent = text;
  eventChoices.innerHTML = '';
  buttons.forEach(([label, run]) => {
    const b = document.createElement('button');
    b.className = 'ctrl';
    b.textContent = label;
    b.onclick = () => { pending = false; eventTitle.textContent = 'LIFE HAPPENS'; eventBox.classList.remove('show'); run(); };
    eventChoices.appendChild(b);
  });
  eventBox.classList.add('show');
}

function pickSkill() {
  const option = (k, label) => [`${label} (${state.sk[k]})`, () => {
    state.sk[k]++;
    state.unspent--;
    addLog(`${label} is now ${state.sk[k]}.`, 'day');
    updateUI();
  }];
  modal('Something finally clicked. Spend 1 skill point.',
    [option('cha', 'Charisma'), option('int', 'Intelligence'), option('str', 'Strength')]);
}

function competition() {
  modal('A local bodybuilding show. Entry is $20.', [
    ['Oil up and compete', () => {
      state.money = Math.max(0, state.money - 20);
      if (Math.random() < 0.05 + 0.09 * state.lv.gym + 0.08 * state.sk.str) {
        state.money += 200;
        state.hope = Math.min(100, state.hope + 20);
        state.goals.trophy = true;
        addLog('You won. The trophy is mostly plastic.', 'day');
      } else {
        state.hope -= 6;
        state.stress = clamp(state.stress + 10);
        addLog('Last place. Someone’s uncle beat you.');
      }
      if (state.hope <= 0) endGame(); else updateUI();
    }],
    ['Stay clothed', updateUI]
  ]);
}

function disaster() {
  const has = k => k === 'money' ? state.money >= 100 : k === 'house' ? state.house
    : k === 'skill' ? Object.values(state.sk).some(v => v > 0) : k === 'gear' ? ownedItems().length > 0 : state.lv[k] > 0;
  const list = DISASTERS.filter(d => has(d[0]));
  if (!list.length) return;
  const [k, text] = rand(list);
  if (k === 'money') { state.money = Math.floor(state.money / 2); }
  else if (k === 'house') { state.house = false; state.rent = 60; }
  else if (k === 'gear') loseItem();
  else if (k === 'skill') state.sk[rand(Object.keys(state.sk).filter(x => state.sk[x] > 0))]--;
  else if (k === 'job' || k === 'date') resetArea(k);
  else state.lv[k]--;
  addLog(text);
  modal(text, [['Of course', updateUI]]);
}

function doAction(type) {
  if (!state.alive || state.actionsLeft <= 0 || pending) return;
  state.last[type] = state.day;
  tickClock(120 + rnd(120)); // each action takes a couple of hours
  const lv = state.lv;
  const spend = () => { state.actionsLeft--; state.attempts++; };
  const finish = () => {
    if (state.hope <= 0) endGame();
    else if (state.actionsLeft === 0) advanceDay();
    else updateUI();
  };

  if (type === 'house') {
    if (state.house || state.money < 1500) return;
    spend();
    state.money -= 1500;
    state.house = true;
    state.rent = 40;
    state.hope = Math.min(100, state.hope + 20);
    addLog('You bought a house. The roof is mostly attached.', 'day');
    return finish();
  }
  if (type === 'rest') {
    spend();
    state.stress = clamp(state.stress - 18);
    state.hope -= 3;
    addLog('You lie down. Nothing goes wrong, mostly because nothing happens.', 'neutral');
    return finish();
  }
  if (type === 'scavenge') {
    spend();
    scavenge();
    return finish();
  }
  if (type === 'gig') {
    spend();
    const pay = 14 + rnd(15) + bonus().gigPay;
    state.money += pay;
    state.stress = clamp(state.stress + 9);
    state.hope -= failHope(3 + Math.random() * 3);
    addLog(`Gig shift. One-star rating, but you keep the $${pay}.`, 'neutral');
    return finish();
  }
  if (type === 'date' && (lv.date === 4 || (lv.date === 3 && !yearDone()))) {
    spend();
    state.money = Math.max(0, state.money - 15);
    state.stress = clamp(state.stress - 8);
    state.hope = Math.min(100, state.hope + 3);
    addLog('Date night. Nobody cries.', 'neutral');
    return finish();
  }

  const miss = state.miss[type] || 0;
  const canWin = type === 'skill' || lv[type] < MAX[type];
  let rolled = canWin && Math.random() < odds(type);
  if (canWin && !rolled && (type === 'date' || type === 'social') && consumeItem('apology')) {
    addLog('You send the 2 AM apology text. Round two.', 'neutral');
    rolled = Math.random() < odds(type);
  }
  if (rolled) {
    spend();
    win(type);
    return finish();
  }
  state.miss[type] = miss + 1; // each miss raises the odds next time

  if ((type === 'job' && lv.job) || (type === 'date' && lv.date)) {
    spend();
    addLog(rand(type === 'job' ? PROMO_FAIL : DATE_FAIL));
    state.hope -= failHope(4 + Math.random() * 5);
    state.stress = clamp(state.stress + failStress(4 + Math.random() * 5));
    if (Math.random() < 0.5) post(...REACT[type]);
    return finish();
  }
  attempt(type);
  if (state.alive && Math.random() < 0.5) post(...REACT[type]);
};

function newDay() {
  rollOverDay();
  if (!state.alive) return;
  const L = state.lv;
  state.money += PAY[L.job] + rnd(12 * L.biz + 1);
  state.hope = Math.min(100, state.hope + L.date + L.social);
  state.stress = clamp(state.stress - 4 * L.gym - 2 * L.social);
  const b = bonus();
  state.money = Math.max(0, state.money + Math.round(PAY[L.job] * b.payPct) + b.moneyDay);
  state.hope = Math.min(100, state.hope + b.hopeDay + state.next.hope);
  state.next.hope = 0;
  state.hope -= heat() * 1.5; // the world pushes back after a win
  state.stress = clamp(state.stress + b.stressDay);
  state.actionsLeft += b.actions;
  if (state.crypto) {
    const r = Math.random();
    if (r < 0.2) { state.money += 100; addLog('The crypto course finally pays. +$100.', 'day'); }
    else if (r < 0.28) { state.money = 0; state.crypto = false; addLog('The coin crashes. So does your account.'); }
  }
  if (state.day >= state.rentDay) payRent();
}

function advanceDay() {
  const maxed = state.stress >= 100; // overnight perks can't undo a burnout
  tickClock(360 + rnd(240)); // the rest of the day
  busy = true;
  newDay();
  busy = false;
  if (!state.alive) return;
  if (state.hope <= 0) { endGame(); return; }
  if (maxed) state.stress = 100;
  saveRun(); // a safe point, before today's event is picked
  if (!quiet && state.stress < 100) {
    const roll = state.queue.some(q => q.day <= state.day) ? 1 : Math.random(); // due follow-ups go first
    if (state.lv.gym > 0 && roll < 0.12) competition();
    else if (state.day > 4 && roll >= 0.12 && roll < Math.min(0.6, 0.24 + heat() * 0.04)) disaster();
    else nextEvent();
  }
  updateUI();
};

function endGame(reason, how = reason ? 'evicted' : 'died') {
  finishRun();
  pending = false;
  eventBox.classList.remove('show');
  if (reason) overMsg.textContent = reason;
  overTitle.textContent = how === 'retired' ? 'RETIRED' : 'OBITUARY';
  obituary(how);
  clearRun();
  if (recordRun(how)) overMsg.textContent = `New best run. ${overMsg.textContent}`;
};

function updateUI() {
  state.hope = Math.min(100, state.hope);
  drawStats();
  if (!state.lv) return;
  if (heat()) dayEl.textContent = `${state.day} · Heat ${heat()}`;
  const lv = state.lv;
  if (state.money >= 1000) state.goals.savings = true;
  const peak = state.peak;
  peak.job = Math.max(peak.job, lv.job);
  peak.date = Math.max(peak.date, lv.date);
  peak.house = peak.house || state.house;
  peak.savings = peak.savings || state.goals.savings;
  if (lv.date >= 3 && yearDone()) state.goals.steady = true;

  rentEl.textContent = `$${state.rent}${state.house ? ' mortgage' : ''} in ${Math.max(0, state.rentDay - state.day)}d` + (state.strikes ? ' (late once)' : '');
  builtEl.textContent = ['biz', 'gym', 'social', 'family'].filter(k => lv[k])
    .map(k => `${AREAS[k].label} ${lv[k]}`).join(' · ') || 'Nothing yet';
  const unlocked = state.unspent || Object.values(state.sk).some(v => v > 0);
  skillEl.textContent = unlocked ? `Charisma ${state.sk.cha} · Int ${state.sk.int} · Strength ${state.sk.str}` : 'Learn a skill to unlock';
  skillEl.style.opacity = unlocked ? 1 : 0.4;

  const rows = [
    ['Life', [['$1,000 saved', state.goals.savings], ['House', peak.house], ['Champion', state.goals.trophy]]],
    ['Love', [['Seeing someone', peak.date >= 1], ['Relationship', peak.date >= 2], ['Steady 1 year', state.goals.steady || peak.date >= 4], ['Married', peak.date >= 4]]],
    ['Career', CAREER.map((name, i) => [name, peak.job > i])]
  ];
  goalsEl.innerHTML = rows.map(([title, chips]) => `<div class="goal-row"><b>${title}</b>${chips
    .map(([text, on]) => `<span class="goal${on ? ' on' : ''}">${text}</span>`).join('')}</div>`).join('');

  Object.entries(actionNames()).forEach(([act, text]) => {
    const tag = actionTag(act);
    document.querySelector(`[data-act="${act}"]`).innerHTML = text + (tag ? `<span class="odds${tag === 'MAX' ? ' max' : ''}">${tag}</span>` : '');
  });
  houseBtn.textContent = state.house ? 'Homeowner' : 'Buy a House ($1,500)';
  houseBtn.disabled = houseBtn.disabled || state.house || state.money < 1500;

  if (!busy && !pending && state.alive) {
    if (state.stress >= 100) burnout();
    else if (state.unspent > 0) pickSkill();
    else if (!state.won && allGoalsLit()) showWin();
  }
  drawGear();
  if (!busy && !pending && state.alive) saveRun();
};

function reset() {
  pending = false;
  eventBox.classList.remove('show');
  startRun();
  const zero = () => Object.fromEntries(Object.keys(AREAS).map(k => [k, 0]));
  Object.assign(state, { lv: zero(), miss: zero(), rent: 60, rentDay: 5, strikes: 0, queue: [], seen: [], sk: { cha: 0, int: 0, str: 0 }, unspent: 0, house: false, goals: { savings: false, trophy: false }, steadySince: 0, last: {}, gear: emptyGear(), bag: [], shop: { day: 0, stock: [] }, next: { hope: 0, rent: 0 }, crypto: false, won: false, winDay: 0, heatFrom: null, ending: '', dumb: { score: 0, text: '' }, peak: { job: 0, date: 0, house: false, savings: false } });
  updateUI();
};

// ===== Obituary =====

const copyBtn = document.getElementById('copyBtn');
const overTitle = document.getElementById('overTitle');

function note(score, text) {
  const d = state.dumb;
  if (score > d.score || (score === d.score && Math.random() < 0.5)) state.dumb = { score, text };
}

function addLog(text, type = 'fail') {
  writeLog(text, type);
  if (type !== 'fail' || !state.dumb) return;
  const score = text === BIZ_OP_FAIL ? 7
    : DISASTERS.some(d => d[1] === text) ? 6
    : text.startsWith('Last place') ? 5
    : FAIL.jobWorked.includes(text) ? 3 : 1;
  note(score, text);
};

function obituary(how) {
  const p = state.peak;
  const extras = [p.house && 'owned a house, briefly', p.savings && 'saved $1,000', state.goals.trophy && 'won a bodybuilding show'].filter(Boolean);
  const days = `${state.day} day${state.day === 1 ? '' : 's'}`;
  const tries = `${state.attempts} time${state.attempts === 1 ? '' : 's'}`;
  const lines = [
    how === 'retired' ? `Retired after ${days}, tried ${tries}.` : `Here lies a local optimist. Lasted ${days}, tried ${tries}.`,
    how === 'retired' ? (state.won ? 'Left on top. Presumably.' : 'Left early. Nobody is sure why.')
      : `Cause of death: ${how === 'evicted' ? 'eviction' : 'ran out of Hope'}.`,
    state.won ? `Ending: ${state.ending}.${how === 'retired' ? '' : ` Then kept going for ${state.day - state.winDay} more days.`}` : '',
    `Career peak: ${p.job ? CAREER[p.job - 1] : 'never hired'}.`,
    `Love life: ${['nobody texted back', 'saw someone', 'had a relationship', 'went steady', 'got married'][p.date]}.`,
    extras.length ? `Also ${extras.join(', ')}.` : 'Survived by one dying plant.',
    `Dumbest moment: ${state.dumb.text || 'Nothing stood out. Somehow worse.'}`
  ].filter(Boolean);
  overStats.innerHTML = lines.map(l => `<div style="margin-bottom:8px">${l}</div>`).join('');
  state.obit = ['FAIL LIFE', ...lines].join('\n');
  copyBtn.textContent = 'Copy obituary';
}

copyBtn.onclick = async () => {
  try {
    await navigator.clipboard.writeText(state.obit);
    copyBtn.textContent = 'Copied';
  } catch {
    copyBtn.textContent = 'Copy failed. Select the text instead.';
  }
};

// ===== Items =====
// Gear gives bonuses while worn; consumables are used from the bag. Item data lives in content.js.
const SLOTS = ['head', 'chest', 'pants', 'feet', 'neck', 'ringL', 'ringR'];
const SLOT_LABEL = { head: 'Head', chest: 'Chest', pants: 'Pants', feet: 'Feet', neck: 'Neck', ringL: 'Left ring', ringR: 'Right ring' };
const gearSlotsEl = document.getElementById('gearSlots');
const bagEl = document.getElementById('bagItems');
const bagCountEl = document.getElementById('bagCount');
const setsEl = document.getElementById('gearSets');
const marketBtn = document.getElementById('marketBtn');

const sign = v => (v > 0 ? '+' : '') + v;
const pct = v => `${v > 0 ? '+' : ''}${Math.round(v * 100)}%`;
const FX_TEXT = {
  shield: v => `${Math.round(v * 100)}% less Hope lost on fails`,
  calm: v => `${Math.round(v * 100)}% less Stress from fails`,
  hopeDay: v => `${sign(v)} Hope a day`,
  stressDay: v => `${sign(v)} Stress a day`,
  moneyDay: v => `${sign(v)} dollars a day`,
  gigPay: v => `${sign(v)} dollars per gig`,
  payPct: v => `${pct(v)} career pay`,
  actions: v => `${sign(v)} action a day`,
  bag: v => `${sign(v)} bag slots`,
  rentCut: v => `rent ${v > 0 ? '-' : '+'}$${Math.abs(v)}`,
  cha: v => `${sign(v)} Charisma`,
  int: v => `${sign(v)} Intelligence`,
  str: v => `${sign(v)} Strength`
};
const effectText = (fx = {}) => [
  ...Object.entries(fx.odds || {}).map(([a, d]) => `${pct(d)} ${AREAS[a] ? AREAS[a].label.toLowerCase() : a} odds`),
  ...Object.entries(fx).filter(([k]) => FX_TEXT[k]).map(([k, v]) => FX_TEXT[k](v))
].join(', ');

const emptyGear = () => Object.fromEntries(SLOTS.map(s => [s, null]));
const equipped = () => (state.gear ? SLOTS.map(s => state.gear[s]).filter(Boolean) : []);
const ownedItems = () => [...equipped(), ...state.bag];
const bagSize = () => 6 + bonus().bag;
const dayActions = () => 3 + bonus().actions;
const sellValue = item => Math.max(1, Math.floor(item.price / 2));
const failHope = n => n * (1 - Math.min(0.8, bonus().shield));
const failStress = n => n * (1 - Math.min(0.8, bonus().calm));

// Adds up everything you are wearing, plus any complete sets.
function bonus() {
  const total = { odds: {}, shield: 0, calm: 0, hopeDay: 0, stressDay: 0, moneyDay: 0, gigPay: 0, payPct: 0, actions: 0, bag: 0, rentCut: 0, cha: 0, int: 0, str: 0 };
  const add = fx => Object.entries(fx).forEach(([k, v]) => {
    if (k === 'odds') Object.entries(v).forEach(([a, d]) => { total.odds[a] = (total.odds[a] || 0) + d; });
    else total[k] = (total[k] || 0) + v;
  });
  const worn = equipped();
  worn.forEach(id => add(ITEMS[id].fx || {}));
  SETS.forEach(set => { if (worn.filter(id => ITEMS[id].set === set.id).length >= set.need) add(set.fx); });
  return total;
}

function consumeItem(id) {
  const i = state.bag.indexOf(id);
  if (i < 0) return false;
  state.bag.splice(i, 1);
  return true;
}

function loseItem() {
  const id = rand(ownedItems());
  const slot = SLOTS.find(s => state.gear[s] === id);
  if (slot) state.gear[slot] = null; else consumeItem(id);
  addLog(`Lost for good: ${ITEMS[id].name}.`);
}

function equip(id) {
  const item = ITEMS[id];
  let slot = item.slot;
  if (slot === 'ring') slot = !state.gear.ringL ? 'ringL' : !state.gear.ringR ? 'ringR' : 'ringL';
  consumeItem(id);
  const old = state.gear[slot];
  state.gear[slot] = id;
  if (old) state.bag.push(old);
  addLog(`You put on the ${item.name}.`, 'neutral');
  updateUI();
}

function unequip(slot) {
  if (state.bag.length >= bagSize()) { addLog('Your bag is full. Sell something first.', 'neutral'); return updateUI(); }
  state.bag.push(state.gear[slot]);
  state.gear[slot] = null;
  updateUI();
}

function sell(id) {
  const item = ITEMS[id];
  consumeItem(id);
  state.money += sellValue(item);
  addLog(`Sold the ${item.name} for $${sellValue(item)}.`, 'neutral');
  updateUI();
}

function useItem(id) {
  const item = ITEMS[id], u = item.use;
  consumeItem(id);
  if (u.actions) state.actionsLeft += u.actions;
  if (u.hopeNext) state.next.hope += u.hopeNext;
  if (u.rentNext) state.next.rent += u.rentNext;
  if (u.crypto) state.crypto = true;
  state.hope = Math.min(100, state.hope + (u.h || 0));
  state.stress = clamp(state.stress + (u.s || 0));
  state.money = Math.max(0, state.money + (u.m || 0));
  addLog(`You use the ${item.name}.`, 'neutral');
  if (u.gamble) {
    const hit = Math.random() < u.gamble[0];
    if (hit) state.money += u.gamble[1];
    addLog(hit ? `The ticket hits. +$${u.gamble[1]}.` : 'Not a winner. Mildly educational.', hit ? 'day' : 'neutral');
  }
  if (state.hope <= 0) endGame(); else updateUI();
}

function showItem(id, slot) {
  if (pending) return;
  const item = ITEMS[id];
  const set = SETS.find(s => s.id === item.set);
  const text = [item.desc, effectText(item.fx), set && `${set.name}: wear ${set.need} pieces for ${effectText(set.fx)}.`].filter(Boolean).join('\n');
  const buttons = [];
  if (slot) buttons.push(['Take it off', () => unequip(slot)]);
  else {
    if (item.slot !== 'use') buttons.push(['Wear it', () => equip(id)]);
    else if (!item.auto) buttons.push(['Use it', () => useItem(id)]);
    buttons.push([`Sell for $${sellValue(item)}`, () => sell(id)]);
  }
  buttons.push(['Close', () => {}]);
  modal(text, buttons, item.name.toUpperCase());
}

// ----- Flea market: new stock every day, 4 regular items and sometimes a back-alley one.
function stockMarket() {
  if (state.shop.day === state.day) return;
  const ids = Object.keys(ITEMS);
  const picks = ids.filter(id => ITEMS[id].tier === 'shop').sort(() => Math.random() - 0.5).slice(0, 4);
  if (Math.random() < 0.5) picks.push(rand(ids.filter(id => ITEMS[id].tier === 'sketchy')));
  state.shop = { day: state.day, stock: picks.map(id => ({ id, price: Math.max(1, Math.round(ITEMS[id].price * (0.8 + Math.random() * 0.5))) })) };
}

function openMarket() {
  if (pending) return;
  stockMarket();
  const { stock } = state.shop;
  const lines = stock.map(s => `${ITEMS[s.id].name} · $${s.price}\n${[effectText(ITEMS[s.id].fx), ITEMS[s.id].desc].filter(Boolean).join(' · ')}`);
  const text = `You have $${Math.floor(state.money)}. Bag ${state.bag.length}/${bagSize()}.\n\n${lines.join('\n\n') || 'Sold out. Come back tomorrow.'}`;
  const buttons = stock.map(s => [`Buy ${ITEMS[s.id].name} ($${s.price})`, () => buy(s)]);
  buttons.push(['Leave', updateUI]);
  modal(text, buttons, 'FLEA MARKET');
}

function buy(entry) {
  const item = ITEMS[entry.id];
  if (state.money < entry.price) addLog(`You can’t afford the ${item.name}.`, 'neutral');
  else if (state.bag.length >= bagSize()) addLog('Your bag is full. Sell or wear something first.', 'neutral');
  else {
    state.money -= entry.price;
    state.bag.push(entry.id);
    state.shop.stock = state.shop.stock.filter(s => s !== entry);
    addLog(`Bought the ${item.name} for $${entry.price}.`, 'neutral');
  }
  updateUI();
  openMarket();
}

// ----- Scavenging: costs an action. Finds, pocket change, junk or a mishap.
function scavenge() {
  const roll = Math.random() - (bonus().odds.scavenge || 0);
  state.hope -= 1 + Math.random() * 2;
  if (roll < 0.32) {
    const id = rand(Object.entries(ITEMS).flatMap(([k, it]) => Array(it.tier === 'sketchy' ? 1 : 3).fill(k)));
    if (state.bag.length >= bagSize()) addLog(`You spot a ${ITEMS[id].name}, but your bag is full.`, 'neutral');
    else {
      state.bag.push(id);
      state.hope += 4;
      addLog(`Found: ${ITEMS[id].name}. ${ITEMS[id].desc}`, 'day');
    }
  } else if (roll < 0.62) {
    const cash = 2 + rnd(9);
    state.money += cash;
    addLog(`${rand(SCAVENGE.coins)} +$${cash}.`, 'neutral');
  } else if (roll < 0.82) {
    state.stress = clamp(state.stress + 3);
    addLog(rand(SCAVENGE.junk), 'neutral');
  } else {
    state.hope -= 3;
    state.stress = clamp(state.stress + 6);
    addLog(rand(SCAVENGE.mishap));
  }
}

function drawGear() {
  gearSlotsEl.innerHTML = '';
  SLOTS.forEach(slot => {
    const id = state.gear[slot];
    const b = document.createElement('button');
    b.className = id ? 'slot' : 'slot empty';
    b.innerHTML = `<span class="slot-name">${SLOT_LABEL[slot]}</span>${id ? ITEMS[id].name : 'Empty'}`;
    b.onclick = () => id && showItem(id, slot);
    gearSlotsEl.appendChild(b);
  });
  bagEl.innerHTML = '';
  state.bag.forEach(id => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = ITEMS[id].name;
    b.onclick = () => showItem(id);
    bagEl.appendChild(b);
  });
  bagCountEl.textContent = `Bag ${state.bag.length}/${bagSize()}`;
  const worn = equipped();
  setsEl.innerHTML = SETS.map(set => {
    const n = worn.filter(id => ITEMS[id].set === set.id).length;
    return `<span class="goal${n >= set.need ? ' on' : ''}">${set.name} ${Math.min(n, set.need)}/${set.need}</span>`;
  }).join('');
  marketBtn.textContent = state.shop.day === state.day ? 'Market' : 'Market •';
}

// Dev check: warns about unknown slots or effect names in items.
function validateItems() {
  const known = ['odds', ...Object.keys(FX_TEXT)];
  for (const [id, it] of Object.entries(ITEMS)) {
    if (![...SLOTS, 'ring', 'use'].includes(it.slot)) console.warn(`Item "${id}": unknown slot "${it.slot}"`);
    Object.keys(it.fx || {}).forEach(k => { if (!known.includes(k)) console.warn(`Item "${id}": unknown effect "${k}"`); });
    if (it.set && !SETS.some(s => s.id === it.set)) console.warn(`Item "${id}": unknown set "${it.set}"`);
  }
}
validateItems();

// ===== Action info =====
// Every button keeps a tag: its odds, or what it does. Hover or press and hold to see what it can give.
function canRoll(act) {
  const lv = state.lv;
  const dateNight = act === 'date' && (lv.date === 4 || (lv.date === 3 && !yearDone()));
  return act === 'skill' || (lv[act] < MAX[act] && !dateNight);
}

function actionNames() {
  const lv = state.lv;
  return {
    job: !lv.job ? 'Apply for Job' : lv.job < 5 ? `Go for ${CAREER[lv.job]}` : 'Run the Company',
    date: ['Ask Someone Out', 'Make It Official', 'Go Steady',
      yearDone() ? 'Propose' : `Date Night (${state.day - state.steadySince}/12)`, 'Date Night'][lv.date],
    biz: 'Start a Side Hustle', gym: 'Go to the Gym', social: 'Try to Make a Friend', skill: 'Learn a New Skill', family: 'Call Mom',
    gig: 'Work a Gig Shift', rest: 'Rest', scavenge: 'Scavenge'
  };
}

function actionTag(act) {
  const b = bonus();
  if (act === 'rest') return '-18 Stress';
  if (act === 'gig') return `$${14 + b.gigPay}-${28 + b.gigPay}`;
  if (act === 'scavenge') return `${Math.round(Math.min(0.95, 0.32 + (b.odds.scavenge || 0)) * 100)}% find`;
  if (act === 'date' && !canRoll('date')) return '-8 Stress';
  if (canRoll(act)) return `${Math.round(odds(act) * 100)}%`;
  return MAX[act] !== undefined ? 'MAX' : '';
}

function actionTip(act) {
  const lv = state.lv;
  const tag = actionTag(act);
  const name = actionNames()[act] || 'Buy a House';
  let text = TIPS[act] || '';
  if (tag === 'MAX') text = TIPS.maxed;
  if (act === 'date' && !canRoll('date')) text = TIPS.dateNight + (lv.date === 3 ? ' Once a year has passed, you can propose.' : '');
  if (act === 'job' && !lv.job) text += ' A miss can still land a day of paid work.';
  if (act === 'job' && lv.job < 5) text += ` Next: ${CAREER[lv.job]}, paying $${PAY[lv.job + 1]} a day.`;
  if (act === 'date' && canRoll('date')) text += ` Next: ${LOVE_STAGES[lv.date + 1]}.`;
  if (act === 'family') text += ` Bailouts you have now: ${lv.family}.`;
  return `<span class="font-semibold text-[#e6e8ee]">${name}</span>${tag ? ` · ${tag}` : ''}<br>${text}`;
}

// ===== Winning =====
// Light every goal and the run is won. You can retire (the run is saved as a win) or keep going,
// where the world pushes back harder every couple of days.
const allGoalsLit = () => state.goals.savings && state.peak.house && state.goals.trophy && state.peak.date >= 4 && state.peak.job >= 5;
const heat = () => (state.heatFrom == null ? 0 : Math.floor((state.day - state.heatFrom) / 2));

function showWin() {
  state.won = true;
  state.winDay = state.day;
  state.ending = ENDINGS.find(e => state.day <= e.until).name;
  addLog(`Every goal is lit. Ending: ${state.ending}.`, 'day');
  modal(`${state.ending}\nDay ${state.day}, ${state.attempts} tries. Everything on the board is lit.\n\nRetire now and this run is saved as a win. Or keep playing: every couple of days the world pushes back harder, with more disasters and a growing daily Hope drain.`,
    [['Retire (save this win)', retire], ['Keep playing (harder)', keepPlaying]], 'YOU DID IT');
}

function keepPlaying() {
  state.heatFrom = state.day;
  addLog('You keep going. The universe notices.', 'neutral');
  updateUI();
}

function retire() {
  endGame('You retire. Everyone assumes you had a plan.', 'retired');
}

// ===== Saving =====
// The current run autosaves in this browser (localStorage). The best finished runs are kept too.
const RUN_KEY = 'failLife.run';
const BEST_KEY = 'failLife.best';
const LOVE_STAGES = ['Single', 'Seeing someone', 'In a relationship', 'Going steady', 'Married'];
const eventTitle = document.getElementById('eventTitle');
const store = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode or storage full */ } },
  remove(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } }
};

function saveRun() {
  store.set(RUN_KEY, { v: 1, state, log: logEl.innerHTML, timeline: timelineEl.innerHTML, recent: recentPosts });
}

function loadRun() {
  const run = store.get(RUN_KEY);
  return run && run.v === 1 && run.state && run.state.alive ? run : null;
}

function clearRun() {
  store.remove(RUN_KEY);
}

// Files a finished run in the top 5. Returns true if it is the new best.
function recordRun(how) {
  if (state.recorded) return false;
  state.recorded = true;
  const p = state.peak;
  const run = {
    days: state.day, tries: state.attempts, score: p.job + p.date,
    career: p.job ? CAREER[p.job - 1] : 'Never hired', love: LOVE_STAGES[p.date], dumb: state.dumb.text,
    won: state.won, winDay: state.winDay, ending: state.ending, how
  };
  const runs = (store.get(BEST_KEY) || []).concat(run)
    .sort((a, b) => (b.won ? 1 : 0) - (a.won ? 1 : 0) || (a.won ? a.winDay - b.winDay : 0) || b.days - a.days || b.score - a.score).slice(0, 5);
  store.set(BEST_KEY, runs);
  return runs[0] === run;
}

function showBestRuns() {
  if (pending) return;
  const runs = store.get(BEST_KEY) || [];
  const head = r => r.won
    ? `${r.ending} · won on day ${r.winDay} · ${r.how === 'retired' ? 'retired' : 'lasted'} to day ${r.days}`
    : `${r.days} days · ${r.career} · ${r.love}${r.how === 'retired' ? ' · retired' : ''}`;
  const clip = t => !t ? 'Nothing stood out.' : t.length > 90 ? t.slice(0, 90) + '…' : t;
  const text = runs.length
    ? runs.map((r, i) => `${i + 1}. ${head(r)}\n${clip(r.dumb)}`).join('\n\n')
    : 'No finished runs yet. Go fail something.';
  modal(text, [['Close', () => {}]], 'BEST RUNS');
}

// ===== Timeline clock =====
// Posts are stamped with the clock and age as it moves: when you act, when a day ends,
// and whenever an ambient post arrives on its own.
const recentPosts = [];

function ago(minutes) {
  const m = Math.floor(minutes);
  if (m < 1) return 'now';
  if (m < 60) return `${m}m`;
  if (m < 1440) return `${Math.floor(m / 60)}h`;
  return `${Math.floor(m / 1440)}d`;
}

function freshPost() {
  const pool = SOCIAL_POSTS.filter(p => !recentPosts.includes(p.text));
  const post = rand(pool.length ? pool : SOCIAL_POSTS);
  recentPosts.push(post.text);
  if (recentPosts.length > 12) recentPosts.shift();
  return post;
}

function tickClock(minutes) {
  state.clock += minutes;
  for (const el of timelineEl.children) {
    const age = state.clock - el.dataset.t;
    const time = el.querySelector('.post-time');
    if (time) time.textContent = ago(age);
    const likes = el.querySelector('.likes');
    const replies = el.querySelector('.replies');
    if (age < 1440 && likes && Math.random() < 0.7) {
      el.dataset.likes = Number(el.dataset.likes) + rnd(30) + 1;
      likes.textContent = `${el.dataset.likes} likes`;
    }
    if (age < 1440 && replies && Math.random() < 0.3) {
      el.dataset.comments = Number(el.dataset.comments) + rnd(4) + 1;
      replies.textContent = `${el.dataset.comments} replies`;
    }
  }
}

// The timeline keeps moving even if the player does nothing.
function scheduleAmbientPost() {
  const timer = setTimeout(() => {
    if (state.alive && !document.hidden) {
      tickClock(2 + rnd(18));
      addSocialPost();
    }
    scheduleAmbientPost();
  }, 6000 + Math.random() * 8000);
  if (timer.unref) timer.unref(); // lets Node tests exit
}
scheduleAmbientPost();

// wire buttons
// Hover (mouse) or press and hold (touch) shows what an action can give.
const tipEl = document.getElementById('actionTip');
const TIP_DEFAULT = 'Hover or press and hold an action to see what it can give.';
let holdTimer = null;
let suppressClick = false;
const showTip = act => { tipEl.innerHTML = actionTip(act); };
const hideTip = () => { tipEl.textContent = TIP_DEFAULT; };
actionButtons.forEach(btn => {
  const act = btn.dataset.act;
  btn.addEventListener('mouseenter', () => showTip(act));
  btn.addEventListener('focus', () => showTip(act));
  btn.addEventListener('mouseleave', hideTip);
  btn.addEventListener('blur', hideTip);
  btn.addEventListener('touchstart', () => {
    holdTimer = setTimeout(() => { suppressClick = true; showTip(act); }, 350);
  }, { passive: true });
  ['touchend', 'touchmove', 'touchcancel'].forEach(type => btn.addEventListener(type, () => {
    clearTimeout(holdTimer);
    if (suppressClick) setTimeout(() => { suppressClick = false; }, 400);
  }, { passive: true }));
  btn.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('click', () => {
    if (suppressClick) { suppressClick = false; return; } // a long press only shows the tip
    doAction(act);
  });
});

endDayBtn.addEventListener('click', endDayEarly);
restartBtn.addEventListener('click', reset);
document.getElementById('runsBtn').addEventListener('click', showBestRuns);
marketBtn.addEventListener('click', openMarket);
document.getElementById('newRunBtn').addEventListener('click', () => {
  if (pending) return;
  modal('Retire to save this run in Best Runs, or start over without saving it?', [['Retire (save this run)', retire], ['Start over (not saved)', reset], ['Keep playing', () => {}]]);
});

// start
// Pick up a saved run if there is one, otherwise start fresh.
const savedRun = loadRun();
reset();
if (savedRun) {
  Object.assign(state, savedRun.state);
  logEl.innerHTML = savedRun.log;
  timelineEl.innerHTML = savedRun.timeline;
  recentPosts.splice(0, recentPosts.length, ...(savedRun.recent || []));
  addLog('You pick up where you left off.', 'neutral');
  updateUI();
}

// Content check: warns in the console about bad storyline ids, areas or effect names.
function validateContent() {
  const fxKeys = ['h', 'm', 's', 'rent', 'up', 'down', 'bluff', 'post', 'roll'];
  const check = (id, fx) => Object.keys(fx).forEach(k => {
    if (!fxKeys.includes(k)) console.warn(`Storyline "${id}": unknown effect "${k}"`);
  });
  for (const [id, ev] of Object.entries(EVENTS)) {
    if (ev.area && !AREAS[ev.area]) console.warn(`Storyline "${id}": unknown area "${ev.area}"`);
    for (const c of ev.choices) {
      if (c.next && !EVENTS[c.next]) console.warn(`Storyline "${id}": unknown next "${c.next}"`);
      check(id, c.fx || {});
      if (c.fx && c.fx.roll) { check(id, c.fx.roll.passFx); check(id, c.fx.roll.failFx); }
    }
  }
  STARTERS.forEach(id => { if (!EVENTS[id]) console.warn(`STARTERS has unknown storyline "${id}"`); });
}
validateContent();

export { state, doAction, endDayEarly, reset, bonus, openMarket, useItem, payRent, showItem, odds, actionTip, actionTag, retire, keepPlaying, heat, allGoalsLit, disaster, apply };
