/* ============================================================
   THE PAGES — shared script
   Sections: Common (lock/timer) → Main Page → Page 1 → Page 2 →
   Page 3 → Page 4 → Finish
   ============================================================ */

/* ---------------- Common ---------------- */

const ROOM_FILES = ['escaperoom.html', 'room1.html', 'room2.html', 'room3.html', 'room4.html', 'finish.html'];

function getMaxUnlocked() {
  return parseInt(localStorage.getItem('pages_maxUnlocked') || '0', 10);
}

function setMaxUnlocked(n) {
  if (n > getMaxUnlocked()) localStorage.setItem('pages_maxUnlocked', String(n));
}

function startTimerIfNeeded() {
  if (!localStorage.getItem('pages_startTime')) {
    localStorage.setItem('pages_startTime', String(Date.now()));
  }
}

function getElapsedFormatted() {
  const start = parseInt(localStorage.getItem('pages_startTime') || String(Date.now()), 10);
  const diff = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const m = Math.floor(diff / 60);
  const s = diff % 60;
  return m + ':' + String(s).padStart(2, '0');
}

function resetProgress() {
  ['pages_maxUnlocked', 'pages_startTime', 'pages_code1', 'pages_code2', 'pages_code3', 'pages_code4']
    .forEach(k => localStorage.removeItem(k));
  window.location.href = 'escaperoom.html';
}

function showLockOverlay(targetIndex, message) {
  const overlay = document.createElement('div');
  overlay.className = 'lock-overlay';
  overlay.innerHTML =
    '<div class="lock-card">' +
      '<h2>You can\'t come back here.</h2>' +
      '<p>' + (message || 'That was the rule. Once you move forward, the page behind you locks.') + '</p>' +
      '<p style="margin-top:1.5rem;"><a class="btn" style="text-decoration:none;" href="' + ROOM_FILES[targetIndex] + '">Continue where you left off</a></p>' +
    '</div>';
  document.body.appendChild(overlay);
}

function enforceLock(pageIndex) {
  const unlocked = getMaxUnlocked();
  if (unlocked > pageIndex) {
    showLockOverlay(unlocked);
  } else {
    setMaxUnlocked(pageIndex);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === undefined) return;

  if (page === 'finish') {
    if (!localStorage.getItem('pages_code4')) {
      showLockOverlay(getMaxUnlocked(), "You haven't actually finished Page Four yet. Nice try.");
    } else {
      const el = document.getElementById('finalTime');
      if (el) el.textContent = getElapsedFormatted();
    }
    return;
  }

  enforceLock(parseInt(page, 10));
});

/* ---------------- Main Page (escaperoom.html) ---------------- */

function text1change() {
  document.getElementById('1').innerHTML = ".. / -... . - / -.-- --- ..- / - .... --- ..- --. .... - / - .... .- - / ... --- -- . - .... .. -. --. / .-- .- ... / .... . .-. . --..-- / -.. .. -.. -. .----. - / -.-- --- ..- ..--..";
  document.getElementById('1').style.color = 'var(--red-bright)';
}
function text1reset() {
  document.getElementById('1').innerHTML = 'The Pages';
  document.getElementById('1').style.color = '';
}

function text2change() {
  document.getElementById('2').innerHTML = 'The Leaderboard is for people who ACTUALLY PLAY THE GAME, not for those with help.';
  document.getElementById('2').style.color = 'var(--red-bright)';
}
function text2reset() {
  document.getElementById('2').innerHTML = "In The Pages, it's recommended to work as an individual but, <br>you can work as a team if required.";
  document.getElementById('2').style.color = '';
}

function text3change() {
  document.getElementById('3').innerHTML = '... you could get different text!';
  document.getElementById('3').style.color = 'var(--red-bright)';
}
function text3reset() {
  document.getElementById('3').innerHTML = 'The Gimmick in "The Pages" is that if you put your cursor here,...';
  document.getElementById('3').style.color = '';
}

function text4change() {
  document.getElementById('4').innerHTML = "I wasn't.";
  document.getElementById('4').style.color = 'var(--red-bright)';
}
function text4reset() {
  document.getElementById('4').innerHTML = 'i was obviously joking go back up';
  document.getElementById('4').style.color = '';
}

function text5change() {
  document.getElementById('5').innerHTML = 'Irdc if u follow ts or not js be civil abt ts';
  document.getElementById('5').style.color = 'var(--red-bright)';
}
function text5reset() {
  document.getElementById('5').innerHTML = 'The Rules';
  document.getElementById('5').style.color = '';
}

function text6change() {
  document.getElementById('6').innerHTML = "And don't act all smart by doing that one shortcut, it's not rlly cool :/";
  document.getElementById('6').style.color = 'var(--red-bright)';
}
function text6reset() {
  document.getElementById('6').innerHTML = "If you click go to a higher page number, such as Page 3, you can't come back to Page 2, 1, or this page.";
  document.getElementById('6').style.color = '';
}

function text7change() {
  document.getElementById('7').innerHTML = 'cc = 24/-2';
  document.getElementById('7').style.color = 'var(--red-bright)';
}
function text7reset() {
  document.getElementById('7').innerHTML = 'Remember, Gxgtavjkpi ku wughwn qvjgt yca qt qvjgt, uqogjqy.';
  document.getElementById('7').style.color = '';
}

function beginGame() {
  startTimerIfNeeded();
  window.location.href = 'room1.html';
}

/* ---------------- Page 1 (room1.html — Equations) ---------------- */

function text11change() {
  document.getElementById('11').innerHTML = 'I know, how absurd.';
  document.getElementById('11').style.color = 'var(--red-bright)';
}
function text11reset() {
  document.getElementById('11').innerHTML = 'Goal: Find the Number with equations.';
  document.getElementById('11').style.color = '';
}

function t12change() {
  document.getElementById('pct5').innerHTML = 'Nothing is here.';
  document.getElementById('pct5').style.color = 'var(--red-bright)';
}
function t12reset() {
  document.getElementById('pct5').innerHTML = '%5';
  document.getElementById('pct5').style.color = '';
}

function checkRoom1() {
  const val = parseInt(document.getElementById('input1').value, 10);
  const fb = document.getElementById('feedback1');
  if (val === 660) {
    fb.textContent = 'Correct — the five impostors add up to 660.';
    fb.className = 'feedback good';
    localStorage.setItem('pages_code1', '660');
    document.getElementById('next1').classList.add('shown');
  } else {
    fb.textContent = 'Not quite. Check every column again — four belong, one doesn\'t.';
    fb.className = 'feedback bad';
  }
}

/* ---------------- Page 2 (room2.html — Cipher) ---------------- */

function checkRoom2() {
  const val = document.getElementById('input2').value.trim();
  const fb = document.getElementById('feedback2');
  if (val === '514') {
    fb.textContent = 'Decoded. 514 it is.';
    fb.className = 'feedback good';
    localStorage.setItem('pages_code2', '514');
    document.getElementById('next2').classList.add('shown');
  } else {
    fb.textContent = "That's not the number hidden in the message.";
    fb.className = 'feedback bad';
  }
}

/* ---------------- Page 3 (room3.html — Patience) ---------------- */

function revealWord(id, digit) {
  const el = document.getElementById(id);
  el.dataset.original = el.dataset.original || el.textContent;
  el.textContent = digit;
  el.style.color = 'var(--red)';
}
function resetWord(id) {
  const el = document.getElementById(id);
  el.textContent = el.dataset.original;
  el.style.color = '';
}

function checkRoom3() {
  const val = parseInt(document.getElementById('input3').value, 10);
  const fb = document.getElementById('feedback3');
  if (val === 618) {
    fb.textContent = '618. Patience pays.';
    fb.className = 'feedback good';
    localStorage.setItem('pages_code3', '618');
    document.getElementById('next3').classList.add('shown');
  } else {
    fb.textContent = 'Hover slower. The page is listening, not shouting.';
    fb.className = 'feedback bad';
  }
}

/* ---------------- Page 4 (room4.html — The Total) ---------------- */

function checkRoom4() {
  const c1 = parseInt(localStorage.getItem('pages_code1') || '660', 10);
  const c2 = parseInt(localStorage.getItem('pages_code2') || '514', 10);
  const c3 = parseInt(localStorage.getItem('pages_code3') || '618', 10);
  const target = c1 + c2 + c3;
  const val = parseInt(document.getElementById('input4').value, 10);
  const fb = document.getElementById('feedback4');
  if (val === target) {
    fb.textContent = "That's it. Page Four is yours.";
    fb.className = 'feedback good';
    localStorage.setItem('pages_code4', String(target));
    document.getElementById('next4').classList.add('shown');
  } else {
    fb.textContent = 'Add them again — slowly.';
    fb.className = 'feedback bad';
  }
}
