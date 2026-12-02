const DIAL_NAMES = ["A", "B", "C", "D", "E", "F"];
const SYMBOL_COUNT = 36; // A-Z = 1..26, 0-9 = 27..36

const MISSIONS = [
  {
    id: 1,
    tabLabel: "ด่าน 1: Caesar Shift",
    badge: "MISSION 01 • พื้นฐาน",
    title: "รหัสลับคีย์เดี่ยว (Single-Key Caesar Cipher)",
    algoLabel: "CAESAR SHIFT: Y = ((X + D_A - 1) mod 36) + 1",
    mode: "shift",
    dialCount: 1,
    revealCount: 0,
    sentence: "Encrypt your data to keep secrets safe.",
    summary: "ระบบตรวจพบข้อความที่ถูกเข้ารหัสด้วยคีย์เพียงตัวเดียว (หน้าปัด A) ลองหมุนหน้าปัด A ทีละขั้นจนอ่านเป็นประโยคภาษาอังกฤษได้",
    clue: "คำใบ้บริบทไซเบอร์: ข้อความพูดถึงการเข้ารหัส (ENCRYPT) ข้อมูล (DATA) เพื่อรักษาความลับ",
    conceptHtml: `
      <p><strong>แนวคิดหลัก:</strong> การเข้ารหัสแบบเลื่อน (Caesar / Shift Cipher) ใช้คีย์ตัวเดียวเลื่อนทุกอักขระเท่ากันหมด</p>
      <ul>
        <li><code>Plaintext</code> = ข้อความปกติที่อ่านเข้าใจได้</li>
        <li><code>Ciphertext</code> = ข้อความที่ผ่านการเข้ารหัสแล้ว</li>
        <li><strong>จุดอ่อน:</strong> Key Space มีแค่ <code>36</code> แบบ ผู้โจมตีใช้ Brute-force ลองครบทุกค่าได้ในเสี้ยววินาที</li>
      </ul>
    `,
    debrief: "สรุปบทเรียน ด่าน 1: การใช้คีย์เดี่ยวมี Key Space เพียง 36 แบบ จึงถูกถอดรหัสแบบ Brute-force ได้ง่ายมาก นี่คือเหตุผลที่ระบบจริงต้องเพิ่มจำนวนคีย์และความซับซ้อน"
  },
  {
    id: 2,
    tabLabel: "ด่าน 2: 3-Dial Affine",
    badge: "MISSION 02 • ระดับกลาง",
    title: "รหัสหลายคีย์ (Polyalphabetic 3 หน้าปัด)",
    algoLabel: "AFFINE POLYALPHABETIC: Y = ((5X + D_k - 1) mod 36) + 1",
    mode: "affine",
    dialCount: 3,
    revealCount: 2,
    sentence: "Strong keys stop hackers from reading logs.",
    summary: "ผู้ส่งยกระดับเป็น 3 หน้าปัด (A, B, C) คุมตำแหน่งตัวอักษรสลับกันไปเรื่อย ๆ ทีมวิเคราะห์ได้คีย์มาแล้ว 2 ตัว ให้หาคีย์ที่เหลืออีก 1 ตัว",
    clue: "คำใบ้บริบทไซเบอร์: พูดถึงคีย์ที่แข็งแรง (STRONG KEYS) เพื่อป้องกันแฮกเกอร์อ่านไฟล์บันทึก (LOGS)",
    conceptHtml: `
      <p><strong>แนวคิดหลัก:</strong> เมื่อใช้คีย์หลายตัวสลับตำแหน่ง (Polyalphabetic) ตัวอักษรเดียวกันใน Plaintext จะถูกเข้ารหัสเป็นคนละตัวใน Ciphertext</p>
      <ul>
        <li>หน้าปัด A คุมตำแหน่ง 1, 4, 7... / หน้าปัด B คุม 2, 5, 8...</li>
        <li>สูตร Affine คูณด้วย <code>5</code> (ซึ่ง gcd(5,36)=1) และถอดรหัสด้วยตัวผกผันการคูณ <code>29</code> เพราะ <code>5 × 29 ≡ 1 (mod 36)</code></li>
        <li>Key Space เพิ่มจาก 36 เป็น <code>36³ = 46,656</code> แบบ!</li>
      </ul>
    `,
    debrief: "สรุปบทเรียน ด่าน 2: การเพิ่มจาก 1 หน้าปัดเป็น 3 หน้าปัด ทำให้ Key Space พุ่งจาก 36 เป็น 46,656 แบบ และทำให้การเดาความถี่ตัวอักษรทำได้ยากขึ้น"
  },
  {
    id: 3,
    tabLabel: "ด่าน 3: 6-Dial SOC",
    badge: "MISSION 03 • ระดับสูง",
    title: "สกัดกั้นข้อมูลรั่วไหล (6 หน้าปัดเต็มรูปแบบ)",
    algoLabel: "6-DIAL AFFINE: Y = ((5X + D_k - 1) mod 36) + 1",
    mode: "affine",
    dialCount: 6,
    revealCount: 4,
    sentence: "Alert server 04 found leaked token in port 443.",
    summary: "ระบบ SOC ดักจับแพ็กเก็ตแจ้งเตือนฉุกเฉินที่ใช้ 6 หน้าปัด (A–F) เข้ารหัสทั้งตัวอักษร A–Z และตัวเลข 0–9 ทีมงานยืนยันคีย์ได้ 4 ตัว ให้หาอีก 2 ตัวที่เหลือ",
    clue: "คำใบ้บริบทไซเบอร์: แจ้งเตือน (ALERT) เซิร์ฟเวอร์หมายเลข 04 พบ Token รั่วไหลผ่านพอร์ต HTTPS (443)",
    conceptHtml: `
      <p><strong>แนวคิดหลัก:</strong> ระบบนี้ขยายชุดสัญลักษณ์เป็น <code>36 ตัว</code> (A–Z = 1–26 และ 0–9 = 27–36) เพื่อให้เข้ารหัสตัวเลขอย่างเลขพอร์ตหรือหมายเลขเครื่องได้ด้วย</p>
      <ul>
        <li>Key Space ของ 6 หน้าปัดคือ <code>36⁶ = 2,176,782,336</code> (กว่า 2.17 พันล้านแบบ)</li>
        <li>สังเกตว่าเมื่อรู้บริบทหรือคำที่น่าจะปรากฏ (<code>Known-Plaintext / Context Clue</code>) เราจะหาคีย์ที่เหลือได้เร็วขึ้นมาก</li>
      </ul>
    `,
    debrief: "สรุปบทเรียน ด่าน 3: แม้ Key Space จะสูงถึง 2.17 พันล้านแบบ แต่หากผู้โจมตีรู้คีย์บางส่วนหรือรู้รูปแบบข้อความ (Known-Plaintext) ก็ยังสามารถอนุมานคีย์ที่เหลือได้"
  },
  {
    id: 4,
    tabLabel: "ด่าน 4: Final Defense",
    badge: "MISSION 04 • ภารกิจสุดท้าย",
    title: "มาตรฐานการเข้ารหัสยุคใหม่ (6 หน้าปัด ท้าทาย)",
    algoLabel: "6-DIAL AFFINE: Y = ((5X + D_k - 1) mod 36) + 1",
    mode: "affine",
    dialCount: 6,
    revealCount: 3,
    sentence: "Use AES 256 and TLS to protect user passwords.",
    summary: "ภารกิจสุดท้าย! ทีม SOC ยืนยันคีย์ได้เพียง 3 จาก 6 หน้าปัด ใช้ทักษะการสังเกตสีแดงและการอนุมานคำศัพท์ไซเบอร์เพื่อถอดรหัสข้อความสำคัญนี้",
    clue: "คำใบ้บริบทไซเบอร์: ข้อความแนะนำให้ใช้มาตรฐานเข้ารหัส AES 256 และโปรโตคอล TLS เพื่อปกป้องรหัสผ่านผู้ใช้",
    conceptHtml: `
      <p><strong>เชื่อมโยงสู่โลกจริง (Real-World Crypto):</strong></p>
      <ul>
        <li><strong>Symmetric Encryption</strong> (เช่น <code>AES-256</code>): ใช้คีย์เดียวกันทั้งเข้ารหัสและถอดรหัส เหมือนเกมหน้าปัดนี้ แต่คีย์ยาว 256 บิต (2²⁵⁶ แบบ)</li>
        <li><strong>Asymmetric Encryption</strong> (เช่น RSA/ECC): ใช้ Public Key เข้ารหัส และ Private Key ถอดรหัส ช่วยแก้ปัญหาการส่งคีย์อย่างปลอดภัย</li>
        <li><strong>TLS/HTTPS:</strong> ผสานทั้งสองแบบเพื่อปกป้องข้อมูลบนเว็บ</li>
      </ul>
    `,
    debrief: "ยอดเยี่ยมมาก! คุณผ่านครบทุกภารกิจแล้ว: ในโลกจริงเราไม่ใช้ Caesar หรือ Affine เพราะถูกวิเคราะห์ได้ง่าย แต่ใช้ AES-256 (Symmetric) ร่วมกับ TLS/Public-Key เพื่อให้ปลอดภัยต่อการโจมตีสมัยใหม่"
  }
];

let currentMissionIndex = 0;
let customMission = null;
let completedMissions = new Set();

let dialValues = Array(6).fill(1);
let targetDialValues = Array(6).fill(1);
let revealedDials = [];
let cipherLetters = [];
let plainText = "";
let plainSentence = "";
let answerWords = [];
let changedCharacterIndexes = new Set();
let answerUnlocked = false;

// Sandbox state
const SANDBOX_MODES = {
  shift1: {
    dialCount: 1,
    mode: "shift",
    formula: "สูตร: Y = ((X + D_A - 1) mod 36) + 1",
    label: "1 หน้าปัด (Caesar Shift)"
  },
  affine3: {
    dialCount: 3,
    mode: "affine",
    formula: "สูตร: Y = ((5X + D_k - 1) mod 36) + 1 (3 หน้าปัด)",
    label: "3 หน้าปัด (Affine)"
  },
  affine6: {
    dialCount: 6,
    mode: "affine",
    formula: "สูตร: Y = ((5X + D_k - 1) mod 36) + 1 (6 หน้าปัด)",
    label: "6 หน้าปัด (Affine)"
  }
};
let sandboxAlgoKey = "affine6";
let labDialValues = [7, 14, 21, 5, 19, 31];
let sbDecryptDialValues = [1, 1, 1, 1, 1, 1];
let sbChangedIndexes = new Set();
let sbLastDecrypted = "";

function letterNumber(letter) {
  if (/[0-9]/.test(letter)) {
    return 27 + Number(letter);
  }
  return letter.charCodeAt(0) - 64;
}

function numberToLetter(number) {
  const index = ((number - 1) % SYMBOL_COUNT + SYMBOL_COUNT) % SYMBOL_COUNT;
  if (index < 26) return String.fromCharCode(65 + index);
  return String(index - 26);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = randInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeSentence(sentence) {
  const trimmed = sentence.trim();
  const withStop = trimmed.endsWith(".") ? trimmed : `${trimmed}.`;
  const normalized = withStop
    .toUpperCase()
    .replace(/,/g, "")
    .replace(/\.$/, "X")
    .replace(/[^A-Z0-9]/g, "");
  const words = withStop
    .toUpperCase()
    .replace(/[,\.]/g, "")
    .replace(/[^A-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return { withStop, normalized, words };
}

function encryptChar(char, key, mode) {
  const x = letterNumber(char);
  let y;
  if (mode === "shift") {
    y = ((x + key - 1) % SYMBOL_COUNT) + 1;
  } else {
    y = ((5 * x + key - 1) % SYMBOL_COUNT) + 1;
  }
  return { y, cipherLetter: numberToLetter(y) };
}

function decryptChar(cipherLetter, key, mode) {
  const yIndex = letterNumber(cipherLetter) - 1;
  let x;
  if (mode === "shift") {
    x = ((yIndex - key + 1) % SYMBOL_COUNT + SYMBOL_COUNT) % SYMBOL_COUNT;
  } else {
    x = (29 * (((yIndex - key + 1) % SYMBOL_COUNT + SYMBOL_COUNT) % SYMBOL_COUNT)) % SYMBOL_COUNT;
  }
  return numberToLetter(x === 0 ? SYMBOL_COUNT : x);
}

function getActiveMission() {
  return customMission || MISSIONS[currentMissionIndex];
}

function renderMissionTabs() {
  const container = document.getElementById("missionTabs");
  container.innerHTML = "";
  MISSIONS.forEach((m, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mission-tab";
    if (!customMission && idx === currentMissionIndex) btn.classList.add("active");
    if (completedMissions.has(m.id)) btn.classList.add("completed");
    btn.textContent = m.tabLabel;
    btn.addEventListener("click", () => {
      customMission = null;
      currentMissionIndex = idx;
      startMission();
    });
    container.appendChild(btn);
  });

  if (customMission) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mission-tab active";
    btn.textContent = "โจทย์จากห้องทดลอง";
    container.appendChild(btn);
  }
}

function normalizeDialValue(value) {
  let normalized = Number.isFinite(value) ? Math.round(value) : 1;
  while (normalized < 1) normalized += SYMBOL_COUNT;
  while (normalized > SYMBOL_COUNT) normalized -= SYMBOL_COUNT;
  return normalized;
}

function createDialGrid() {
  const mission = getActiveMission();
  const dialGrid = document.getElementById("dialGrid");
  dialGrid.innerHTML = "";

  for (let dialIndex = 0; dialIndex < mission.dialCount; dialIndex += 1) {
    const dial = document.createElement("article");
    dial.className = "dial";
    if (revealedDials.includes(dialIndex)) dial.classList.add("revealed");
    dial.innerHTML = `
      <span class="dial-name">DIAL ${DIAL_NAMES[dialIndex]}${revealedDials.includes(dialIndex) ? " ★" : ""}</span>
      <button class="dial-wheel" id="dialWheel${dialIndex}" type="button" data-dial="${dialIndex}" aria-label="หมุนหน้าปัด ${DIAL_NAMES[dialIndex]}">
        <span class="dial-wheel-value" id="dialValue${dialIndex}">${dialValues[dialIndex]}</span>
      </button>
      <div class="dial-stepper">
        <button class="step-btn" type="button" data-step="-1" data-dial="${dialIndex}" aria-label="ลดค่าหน้าปัด ${DIAL_NAMES[dialIndex]}">−</button>
        <button class="step-btn" type="button" data-step="1" data-dial="${dialIndex}" aria-label="เพิ่มค่าหน้าปัด ${DIAL_NAMES[dialIndex]}">+</button>
      </div>
    `;
    dialGrid.appendChild(dial);
  }

  dialGrid.querySelectorAll(".dial-wheel").forEach((wheel) => {
    const dialIndex = Number(wheel.dataset.dial);
    let dragStartY = null;
    let dragStartValue = null;

    wheel.addEventListener("pointerdown", (event) => {
      wheel.setPointerCapture(event.pointerId);
      dragStartY = event.clientY;
      dragStartValue = dialValues[dialIndex];
    });

    wheel.addEventListener("pointermove", (event) => {
      if (dragStartY === null) return;
      const steps = Math.round((dragStartY - event.clientY) / 8);
      setDial(dialIndex, dragStartValue + steps);
    });

    wheel.addEventListener("pointerup", () => {
      dragStartY = null;
      dragStartValue = null;
    });

    wheel.addEventListener("wheel", (event) => {
      event.preventDefault();
      setDial(dialIndex, dialValues[dialIndex] + (event.deltaY < 0 ? 1 : -1));
    }, { passive: false });

    wheel.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      setDial(dialIndex, dialValues[dialIndex] + (event.key === "ArrowUp" ? 1 : -1));
    });
  });

  dialGrid.querySelectorAll(".step-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialIndex = Number(btn.dataset.dial);
      const step = Number(btn.dataset.step);
      setDial(dialIndex, dialValues[dialIndex] + step);
    });
  });
}

function getDecryptedText() {
  const mission = getActiveMission();
  return cipherLetters.map((item, idx) => {
    const dialIndex = idx % mission.dialCount;
    return decryptChar(item.cipherLetter, dialValues[dialIndex], mission.mode);
  }).join("");
}

function setDial(dialIndex, value) {
  const previousText = getDecryptedText();
  dialValues[dialIndex] = normalizeDialValue(value);
  const valueEl = document.getElementById(`dialValue${dialIndex}`);
  if (valueEl) valueEl.textContent = dialValues[dialIndex];
  const nextText = getDecryptedText();
  changedCharacterIndexes = new Set();
  for (let i = 0; i < nextText.length; i += 1) {
    if (nextText[i] !== previousText[i]) changedCharacterIndexes.add(i);
  }
  updateTexts();
}

function updateTexts() {
  const mission = getActiveMission();
  const encryptedContainer = document.getElementById("encryptedText");
  const decryptedContainer = document.getElementById("decryptedText");

  encryptedContainer.innerHTML = "";
  const encryptedValue = cipherLetters.map((item) => item.cipherLetter).join("");
  for (let start = 0; start < encryptedValue.length; start += 4) {
    const group = document.createElement("span");
    group.className = "cipher-group";
    group.textContent = encryptedValue.slice(start, start + 4);
    encryptedContainer.appendChild(group);
  }

  decryptedContainer.innerHTML = "";
  let decryptedText = "";
  for (let start = 0; start < cipherLetters.length; start += 4) {
    const group = document.createElement("span");
    group.className = "cipher-group";
    for (let i = start; i < Math.min(start + 4, cipherLetters.length); i += 1) {
      const dialIndex = i % mission.dialCount;
      const rendered = decryptChar(cipherLetters[i].cipherLetter, dialValues[dialIndex], mission.mode);
      const span = document.createElement("span");
      span.className = "cipher-letter";
      if (changedCharacterIndexes.has(i)) span.classList.add("changed");
      span.textContent = rendered;
      group.appendChild(span);
      decryptedText += rendered;
    }
    decryptedContainer.appendChild(group);
  }

  setAnswerUnlocked(decryptedText === plainText);
}

function setAnswerUnlocked(unlocked) {
  const section = document.getElementById("answerSection");
  section.hidden = !unlocked;

  if (!unlocked && answerUnlocked) {
    document.querySelectorAll("#answerGrid input").forEach((input) => {
      input.value = "";
    });
    document.getElementById("answerStatus").textContent = "ถอดรหัสให้ครบทุกหน้าปัดเพื่อปลดล็อกช่องคำตอบ";
    document.getElementById("answerStatus").className = "answer-status";
  } else if (unlocked && !answerUnlocked) {
    document.getElementById("answerStatus").textContent = "พิมพ์ประโยคที่แกะได้ลงในช่องด้านล่างทีละตัวอักษร";
    document.getElementById("answerStatus").className = "answer-status";
    document.querySelector("#answerGrid input")?.focus();
  }

  answerUnlocked = unlocked;
}

function buildAnswerGrid() {
  const grid = document.getElementById("answerGrid");
  grid.innerHTML = "";
  let position = 0;

  answerWords.forEach((word, wordIndex) => {
    const wordElement = document.createElement("span");
    wordElement.className = "answer-word";
    const wordSymbols = wordIndex === answerWords.length - 1 ? `${word}X` : word;

    for (const symbol of wordSymbols) {
      const input = document.createElement("input");
      input.className = "answer-cell";
      if (symbol === "X" && position === plainText.length - 1) input.classList.add("stop-cell");
      input.type = "text";
      input.maxLength = 1;
      input.autocomplete = "off";
      input.spellcheck = false;
      input.dataset.position = String(position);
      input.addEventListener("input", () => handleAnswerInput(input));
      input.addEventListener("keydown", (event) => {
        const cells = [...grid.querySelectorAll("input")];
        const index = Number(input.dataset.position);
        if (event.key === "Backspace" && !input.value && index > 0) {
          cells[index - 1].focus();
        } else if (event.key === "ArrowLeft" && index > 0) {
          event.preventDefault();
          cells[index - 1].focus();
        } else if (event.key === "ArrowRight" && index < cells.length - 1) {
          event.preventDefault();
          cells[index + 1].focus();
        }
      });
      wordElement.appendChild(input);
      position += 1;
    }

    grid.appendChild(wordElement);
  });
}

function normalizeAnswer(value) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function handleAnswerInput(input) {
  const cells = [...document.querySelectorAll("#answerGrid input")];
  const start = Number(input.dataset.position);
  const symbols = normalizeAnswer(input.value);

  if (!symbols) {
    input.value = "";
  } else {
    symbols.split("").forEach((symbol, offset) => {
      const cell = cells[start + offset];
      if (cell) cell.value = symbol;
    });
    const nextCell = cells[Math.min(start + symbols.length, cells.length - 1)];
    nextCell.focus();
  }

  updateAnswerStatus();
}

function updateAnswerStatus() {
  const cells = [...document.querySelectorAll("#answerGrid input")];
  const status = document.getElementById("answerStatus");
  if (!status || !answerUnlocked) return;

  const answer = cells.map((input) => normalizeAnswer(input.value)).join("");
  if (!answer) {
    status.textContent = "พิมพ์ประโยคที่แกะได้ลงในช่องด้านล่างทีละตัวอักษร";
    status.className = "answer-status";
    return;
  }

  let correctCharacters = 0;
  for (let i = 0; i < answer.length && i < plainText.length; i += 1) {
    if (answer[i] === plainText[i]) correctCharacters += 1;
  }

  if (answer === plainText) {
    status.textContent = "ถูกต้องครบถ้วน! (VERIFIED)";
    status.className = "answer-status correct";
    showWinOverlay();
  } else {
    status.textContent = `ตรงกับคำตอบ ${correctCharacters} / ${plainText.length} ตัวอักษร`;
    status.className = "answer-status";
  }
}

function showWinOverlay() {
  const mission = getActiveMission();
  if (!customMission) completedMissions.add(mission.id);
  renderMissionTabs();

  document.getElementById("winTitle").textContent = `ผ่าน${mission.title}`;
  document.getElementById("winMessage").textContent = plainSentence;
  document.getElementById("winDebrief").textContent = mission.debrief;

  const nextBtn = document.getElementById("nextMissionButton");
  if (!customMission && currentMissionIndex < MISSIONS.length - 1) {
    nextBtn.hidden = false;
    nextBtn.textContent = "ไปภารกิจถัดไป";
  } else {
    nextBtn.hidden = true;
  }

  document.getElementById("winOverlay").hidden = false;
}

function startMission(fixedTargets = null) {
  const mission = getActiveMission();
  const parsed = normalizeSentence(mission.sentence);
  plainSentence = parsed.withStop;
  plainText = parsed.normalized;
  answerWords = parsed.words;

  dialValues = Array(mission.dialCount).fill(1);
  changedCharacterIndexes = new Set();
  targetDialValues = fixedTargets
    ? fixedTargets.slice(0, mission.dialCount)
    : Array.from({ length: mission.dialCount }, () => randInt(2, SYMBOL_COUNT));

  cipherLetters = [];
  for (let i = 0; i < plainText.length; i += 1) {
    const dialIndex = i % mission.dialCount;
    const { y, cipherLetter } = encryptChar(plainText[i], targetDialValues[dialIndex], mission.mode);
    cipherLetters.push({ letter: plainText[i], cipherLetter, y });
  }

  document.getElementById("winOverlay").hidden = true;
  answerUnlocked = false;
  buildAnswerGrid();
  document.getElementById("answerSection").hidden = true;

  // Populate mission metadata
  const keySpace = Math.pow(SYMBOL_COUNT, mission.dialCount).toLocaleString("en-US");
  document.getElementById("keySpaceBadge").textContent = `KEY SPACE: ${keySpace}`;
  document.getElementById("missionBadge").textContent = mission.badge;
  document.getElementById("cipherAlgoLabel").textContent = mission.algoLabel;
  document.getElementById("missionTitle").textContent = mission.title;
  document.getElementById("reportSummary").textContent = mission.summary;
  document.getElementById("missionClue").textContent = mission.clue;
  document.getElementById("conceptContent").innerHTML = mission.conceptHtml;

  const dialIndices = Array.from({ length: mission.dialCount }, (_, i) => i);
  revealedDials = shuffle(dialIndices).slice(0, mission.revealCount).sort((a, b) => a - b);

  const keyList = document.getElementById("keyList");
  keyList.innerHTML = "";
  if (revealedDials.length === 0) {
    const chip = document.createElement("span");
    chip.className = "key-chip";
    chip.textContent = "ไม่มีคีย์เริ่มต้น (ทดลองหมุนหน้าปัด A หาเอง)";
    keyList.appendChild(chip);
  } else {
    revealedDials.forEach((dialIndex) => {
      const chip = document.createElement("span");
      chip.className = "key-chip";
      chip.textContent = `DIAL ${DIAL_NAMES[dialIndex]} = ${targetDialValues[dialIndex]}`;
      keyList.appendChild(chip);
    });
  }

  renderMissionTabs();
  createDialGrid();
  updateTexts();
}

function resetDials() {
  const mission = getActiveMission();
  dialValues = Array(mission.dialCount).fill(1);
  changedCharacterIndexes = new Set();
  createDialGrid();
  updateTexts();
}

// ===== SANDBOX (ENCRYPT & DECRYPT) =====
function getSandboxConfig() {
  return SANDBOX_MODES[sandboxAlgoKey];
}

function bindDialWheelControls(container, getValue, setValue) {
  container.querySelectorAll(".dial-wheel").forEach((wheel) => {
    const idx = Number(wheel.dataset.dial);
    let dragStartY = null;
    let dragStartVal = null;

    wheel.addEventListener("pointerdown", (e) => {
      wheel.setPointerCapture(e.pointerId);
      dragStartY = e.clientY;
      dragStartVal = getValue(idx);
    });

    wheel.addEventListener("pointermove", (e) => {
      if (dragStartY === null) return;
      const steps = Math.round((dragStartY - e.clientY) / 8);
      setValue(idx, dragStartVal + steps);
    });

    wheel.addEventListener("pointerup", () => {
      dragStartY = null;
      dragStartVal = null;
    });

    wheel.addEventListener("wheel", (e) => {
      e.preventDefault();
      setValue(idx, getValue(idx) + (e.deltaY < 0 ? 1 : -1));
    }, { passive: false });

    wheel.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      setValue(idx, getValue(idx) + (e.key === "ArrowUp" ? 1 : -1));
    });
  });

  container.querySelectorAll(".step-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.dial);
      const step = Number(btn.dataset.step);
      setValue(idx, getValue(idx) + step);
    });
  });
}

function renderSandboxHeader() {
  const cfg = getSandboxConfig();
  const ks = Math.pow(SYMBOL_COUNT, cfg.dialCount).toLocaleString("en-US");
  document.getElementById("sandboxKeySpace").textContent = `KEY SPACE: ${ks}`;
  document.getElementById("sandboxFormula").textContent = cfg.formula;
  document.querySelectorAll(".sandbox-algo-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.algo === sandboxAlgoKey);
  });
}

function renderLabDials() {
  const cfg = getSandboxConfig();
  const grid = document.getElementById("labDialGrid");
  grid.innerHTML = "";
  for (let idx = 0; idx < cfg.dialCount; idx += 1) {
    const dial = document.createElement("article");
    dial.className = "dial";
    dial.innerHTML = `
      <span class="dial-name">KEY ${DIAL_NAMES[idx]}</span>
      <button class="dial-wheel" type="button" data-dial="${idx}" aria-label="คีย์เข้ารหัส ${DIAL_NAMES[idx]}">
        <span class="dial-wheel-value" id="labDialVal${idx}">${labDialValues[idx]}</span>
      </button>
      <div class="dial-stepper">
        <button class="step-btn" type="button" data-step="-1" data-dial="${idx}">−</button>
        <button class="step-btn" type="button" data-step="1" data-dial="${idx}">+</button>
      </div>
    `;
    grid.appendChild(dial);
  }
  bindDialWheelControls(grid, (i) => labDialValues[i], setLabDial);
}

function renderSandboxDecryptDials() {
  const cfg = getSandboxConfig();
  const grid = document.getElementById("sbDecryptDialGrid");
  grid.innerHTML = "";
  for (let idx = 0; idx < cfg.dialCount; idx += 1) {
    const dial = document.createElement("article");
    dial.className = "dial";
    dial.innerHTML = `
      <span class="dial-name">KEY ${DIAL_NAMES[idx]}</span>
      <button class="dial-wheel" type="button" data-dial="${idx}" aria-label="คีย์ถอดรหัส ${DIAL_NAMES[idx]}">
        <span class="dial-wheel-value" id="sbDecDialVal${idx}">${sbDecryptDialValues[idx]}</span>
      </button>
      <div class="dial-stepper">
        <button class="step-btn" type="button" data-step="-1" data-dial="${idx}">−</button>
        <button class="step-btn" type="button" data-step="1" data-dial="${idx}">+</button>
      </div>
    `;
    grid.appendChild(dial);
  }
  bindDialWheelControls(grid, (i) => sbDecryptDialValues[i], setSandboxDecryptDial);
}

function setLabDial(idx, val) {
  labDialValues[idx] = normalizeDialValue(val);
  const el = document.getElementById(`labDialVal${idx}`);
  if (el) el.textContent = labDialValues[idx];
  updateLabOutput();
}

function computeSandboxEncrypt() {
  const cfg = getSandboxConfig();
  const raw = document.getElementById("labPlainInput").value;
  const parsed = normalizeSentence(raw || "HELLO CYBER.");
  let encrypted = "";
  for (let i = 0; i < parsed.normalized.length; i += 1) {
    const key = labDialValues[i % cfg.dialCount];
    encrypted += encryptChar(parsed.normalized[i], key, cfg.mode).cipherLetter;
  }
  return { parsed, encrypted };
}

function updateLabOutput() {
  const { parsed, encrypted } = computeSandboxEncrypt();
  document.getElementById("labNormalized").textContent = parsed.normalized || "-";

  const out = document.getElementById("labCipherOutput");
  out.innerHTML = "";
  for (let s = 0; s < encrypted.length; s += 4) {
    const span = document.createElement("span");
    span.className = "cipher-group";
    span.textContent = encrypted.slice(s, s + 4);
    out.appendChild(span);
  }
}

function computeSandboxDecryptText(cleanCipher) {
  const cfg = getSandboxConfig();
  let result = "";
  for (let i = 0; i < cleanCipher.length; i += 1) {
    const key = sbDecryptDialValues[i % cfg.dialCount];
    result += decryptChar(cleanCipher[i], key, cfg.mode);
  }
  return result;
}

function setSandboxDecryptDial(idx, val) {
  const cleanCipher = normalizeAnswer(document.getElementById("sbCipherInput").value);
  const prev = computeSandboxDecryptText(cleanCipher);
  sbDecryptDialValues[idx] = normalizeDialValue(val);
  const el = document.getElementById(`sbDecDialVal${idx}`);
  if (el) el.textContent = sbDecryptDialValues[idx];
  const next = computeSandboxDecryptText(cleanCipher);
  sbChangedIndexes = new Set();
  for (let i = 0; i < next.length; i += 1) {
    if (next[i] !== prev[i]) sbChangedIndexes.add(i);
  }
  updateSandboxDecryptOutput();
}

function updateSandboxDecryptOutput() {
  const cfg = getSandboxConfig();
  const cleanCipher = normalizeAnswer(document.getElementById("sbCipherInput").value);
  const out = document.getElementById("sbDecryptedOutput");
  const status = document.getElementById("sbDecryptStatus");
  out.innerHTML = "";

  if (!cleanCipher) {
    out.textContent = "— วางข้อความเข้ารหัสหรือกด 'ส่งไปฝั่งถอดรหัส →' —";
    status.textContent = "";
    status.className = "answer-status";
    sbLastDecrypted = "";
    return;
  }

  const decrypted = computeSandboxDecryptText(cleanCipher);
  sbLastDecrypted = decrypted;

  for (let start = 0; start < decrypted.length; start += 4) {
    const group = document.createElement("span");
    group.className = "cipher-group";
    for (let i = start; i < Math.min(start + 4, decrypted.length); i += 1) {
      const span = document.createElement("span");
      span.className = "cipher-letter";
      if (sbChangedIndexes.has(i)) span.classList.add("changed");
      span.textContent = decrypted[i];
      group.appendChild(span);
    }
    out.appendChild(group);
  }

  // Check if matches left-side encrypt when cipher matches
  const { parsed, encrypted } = computeSandboxEncrypt();
  const keysMatch = Array.from({ length: cfg.dialCount }, (_, i) => labDialValues[i] === sbDecryptDialValues[i]).every(Boolean);
  if (cleanCipher === encrypted && keysMatch) {
    status.textContent = `ถอดรหัสตรงกับต้นฉบับ 100%! (${parsed.normalized.length} อักขระ) — คีย์ฝั่งเข้ารหัสและถอดรหัสตรงกันทุกหน้าปัด`;
    status.className = "answer-status correct";
  } else {
    status.textContent = `กำลังถอดรหัส ${cleanCipher.length} อักขระ ด้วยคีย์: ${Array.from({ length: cfg.dialCount }, (_, i) => `${DIAL_NAMES[i]}=${sbDecryptDialValues[i]}`).join(", ")}`;
    status.className = "answer-status";
  }
}

function renderSandboxAll() {
  renderSandboxHeader();
  renderLabDials();
  renderSandboxDecryptDials();
  updateLabOutput();
  updateSandboxDecryptOutput();
}

function switchMode(mode) {
  const playView = document.getElementById("playView");
  const labView = document.getElementById("labView");
  const playBtn = document.getElementById("modePlayBtn");
  const labBtn = document.getElementById("modeLabBtn");

  if (mode === "play") {
    playView.hidden = false;
    labView.hidden = true;
    playBtn.classList.add("active");
    playBtn.classList.remove("secondary");
    labBtn.classList.remove("active");
    labBtn.classList.add("secondary");
  } else {
    playView.hidden = true;
    labView.hidden = false;
    labBtn.classList.add("active");
    labBtn.classList.remove("secondary");
    playBtn.classList.remove("active");
    playBtn.classList.add("secondary");
    renderSandboxAll();
    if (!document.getElementById("sbCipherInput").value.trim()) {
      const { encrypted } = computeSandboxEncrypt();
      document.getElementById("sbCipherInput").value = encrypted.match(/.{1,4}/g)?.join(" ") || encrypted;
      updateSandboxDecryptOutput();
    }
  }
}

// Event bindings
document.getElementById("modePlayBtn").addEventListener("click", () => switchMode("play"));
document.getElementById("modeLabBtn").addEventListener("click", () => switchMode("lab"));
document.getElementById("newMission").addEventListener("click", () => startMission());
document.getElementById("resetDials").addEventListener("click", resetDials);
document.getElementById("replayMissionButton").addEventListener("click", () => startMission());
document.getElementById("nextMissionButton").addEventListener("click", () => {
  if (currentMissionIndex < MISSIONS.length - 1) {
    currentMissionIndex += 1;
    startMission();
  }
});

document.querySelectorAll(".sandbox-algo-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    sandboxAlgoKey = btn.dataset.algo;
    sbChangedIndexes = new Set();
    renderSandboxAll();
  });
});

document.getElementById("labPlainInput").addEventListener("input", updateLabOutput);
document.getElementById("sbCipherInput").addEventListener("input", () => {
  sbChangedIndexes = new Set();
  updateSandboxDecryptOutput();
});

document.getElementById("labRandomKeys").addEventListener("click", () => {
  labDialValues = Array.from({ length: 6 }, () => randInt(1, SYMBOL_COUNT));
  renderLabDials();
  updateLabOutput();
});

document.getElementById("sbSendToDecryptBtn").addEventListener("click", () => {
  const { encrypted } = computeSandboxEncrypt();
  document.getElementById("sbCipherInput").value = encrypted.match(/.{1,4}/g)?.join(" ") || encrypted;
  sbChangedIndexes = new Set();
  updateSandboxDecryptOutput();
  document.getElementById("labStatus").textContent = "ส่ง Ciphertext ไปฝั่งถอดรหัสแล้ว — ลองหมุนหน้าปัดฝั่งขวาเพื่อถอดรหัส!";
  document.getElementById("labStatus").className = "answer-status correct";
});

document.getElementById("sbSyncKeysBtn").addEventListener("click", () => {
  sbDecryptDialValues = [...labDialValues];
  sbChangedIndexes = new Set();
  renderSandboxDecryptDials();
  updateSandboxDecryptOutput();
});

document.getElementById("sbResetDecDialsBtn").addEventListener("click", () => {
  sbDecryptDialValues = [1, 1, 1, 1, 1, 1];
  sbChangedIndexes = new Set();
  renderSandboxDecryptDials();
  updateSandboxDecryptOutput();
});

document.getElementById("labCopyBtn").addEventListener("click", async () => {
  const cfg = getSandboxConfig();
  const { encrypted } = computeSandboxEncrypt();
  const grouped = encrypted.match(/.{1,4}/g)?.join(" ") || encrypted;
  const keyStr = Array.from({ length: cfg.dialCount }, (_, i) => `${DIAL_NAMES[i]}=${labDialValues[i]}`).join(", ");
  const text = `MODE: ${cfg.label}\nCIPHERTEXT: ${grouped}\nKEYS: ${keyStr}`;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("labStatus").textContent = "คัดลอก Ciphertext และคีย์ลงคลิปบอร์ดแล้ว!";
    document.getElementById("labStatus").className = "answer-status correct";
  } catch {
    document.getElementById("labStatus").textContent = text;
  }
});

document.getElementById("labSendToPlayBtn").addEventListener("click", () => {
  const cfg = getSandboxConfig();
  const raw = document.getElementById("labPlainInput").value.trim();
  if (!raw || normalizeSentence(raw).normalized.length < 4) {
    document.getElementById("labStatus").textContent = "กรุณาพิมพ์ข้อความภาษาอังกฤษ/ตัวเลขอย่างน้อย 4 ตัวอักษร";
    return;
  }
  const revealCount = cfg.dialCount === 1 ? 0 : cfg.dialCount === 3 ? 2 : 4;
  customMission = {
    id: 99,
    tabLabel: "โจทย์จากแซนด์บ็อกซ์",
    badge: `SANDBOX CHALLENGE • ${cfg.label}`,
    title: "ภารกิจถอดรหัสจากด่านแซนด์บ็อกซ์",
    algoLabel: cfg.formula,
    mode: cfg.mode,
    dialCount: cfg.dialCount,
    revealCount,
    sentence: raw,
    summary: `โจทย์นี้ถูกสร้างจากด่านแซนด์บ็อกซ์ด้วยโหมด ${cfg.label} ระบบสุ่มแสดงคีย์เริ่มต้นให้ ${revealCount} ตัว`,
    clue: "คำใบ้: สังเกตตัวอักษรที่เปลี่ยนเป็นสีแดงเมื่อหมุนหน้าปัดแต่ละตัว เพื่อต่อคำให้สมบูรณ์",
    conceptHtml: `
      <p><strong>กิจกรรมคู่หู (Peer Crypto Challenge):</strong></p>
      <ul>
        <li>ผู้ส่ง (Sender) เป็นคนตั้งข้อความและคีย์จากด่านแซนด์บ็อกซ์</li>
        <li>ผู้รับ (Receiver) ต้องรู้คีย์ที่ตรงกันจึงจะถอดรหัสได้ (Symmetric Key)</li>
      </ul>
    `,
    debrief: "ถอดรหัสโจทย์จากด่านแซนด์บ็อกซ์สำเร็จ! กิจกรรมนี้จำลองการทำงานของ Symmetric Encryption ที่ผู้ส่งและผู้รับต้องใช้ชุดคีย์เดียวกัน"
  };
  switchMode("play");
  startMission([...labDialValues]);
});

// Boot
startMission();
