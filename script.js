// 🔥 명언 리스트
const quotes = [
"시간은 인간이 쓸 수 있는 가장 값진 비용이다. – 테오프라스토스",
"어제를 후회하는 것은 창살 없는 감옥에 자신을 가두는 것이다. – 고사성어",
"당신은 지체할지 모르지만, 시간은 지체하지 않는다. – 벤자민 프랭크린",
"가장 바쁜 사람이 가장 많은 시간을 가진다. – 알렉산드르 비네",
"시간을 선택하는 것은 시간을 절약하는 것이다. – 베이컨",
"승자는 시간을 관리하며 살고, 패자는 시간에 끌려 다니며 산다. – J. 하비스",
"오늘이라는 날은 두 번 다시 오지 않는다. – 단테",
"미래를 신뢰하지 마라, 과거는 묻어버려라, 현재에 행동하라. – 롱펠로",
"짧은 인생은 시간의 낭비로 더 짧아진다. – 새뮤얼 존슨",
"시간은 우정을 깊게 하지만 사랑은 희미하게 한다. – 라 브뤼예르",

"우리가 마주칠 불행은 우리가 낭비한 시간의 보복이다. – 나폴레옹",
"가장 어리석은 변명은 '시간이 없어서'이다. – 에디슨",
"미래는 주저하고 현재는 날아가며 과거는 멈춰 있다. – 실러",
"보통 사람은 시간을 소비하고, 재능 있는 사람은 시간을 이용한다. – 쇼펜하우어",
"시간을 지배하는 자가 인생을 지배한다. – 작자 미상",
"잃어버린 시간은 다시 찾을 수 없다. – 벤자민 프랭크린",
"시간은 위대한 스승이지만 제자를 모두 떠나보낸다. – 베를리오즈",
"가장 큰 시간 낭비는 과거와 미래에 집착하는 것이다. – 작자 미상",
"인생은 짧고 예술은 길다. – 히포크라테스",
"시간은 모든 것을 변화시킨다. – 헤라클레이토스"
];

// 랜덤 명언
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.getElementById("quote").innerText = randomQuote;

// 🔥 4초 후 메인 화면
setTimeout(() => {
  document.getElementById("splash").style.display = "none";
  document.getElementById("main").style.display = "block";
}, 4000);

// =======================
// 🔥 메인 앱 기능
// =======================

let currentDate = new Date();

function getDateKey(date) {
  return `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`;
}

function getData() {
  return JSON.parse(localStorage.getItem("timingData")) || {};
}

function saveData(data) {
  localStorage.setItem("timingData", JSON.stringify(data));
}

function render() {
  const data = getData();
  const key = getDateKey(currentDate);

  const today = new Date();
  let title = "오늘";
  if (key < getDateKey(today)) title = "어제";
  if (key > getDateKey(today)) title = "내일";

  document.getElementById("dateTitle").innerText = title;

  // du
  const duList = document.getElementById("duList");
  duList.innerHTML = "";
  const duTasks = data[key]?.du || [];

  duTasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task " + (task.done ? "done" : "");

    div.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""}
      onchange="toggleTask('du', ${index})">
      ${task.text}
    `;
    duList.appendChild(div);
  });

  // allways
  const allwaysList = document.getElementById("allwaysList");
  allwaysList.innerHTML = "";
  const allwaysTasks = data["allways"] || [];

  allwaysTasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task " + (task.done ? "done" : "");

    div.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""}
      onchange="toggleTask('allways', ${index})">
      ${task.text}
    `;
    allwaysList.appendChild(div);
  });
}

function addTask(type) {
  const input = document.getElementById(type + "Input");
  const text = input.value;
  if (!text) return;

  const data = getData();
  const key = getDateKey(currentDate);

  if (type === "du") {
    if (!data[key]) data[key] = { du: [] };
    if (!data[key].du) data[key].du = [];

    data[key].du.push({ text, done: false });
  } else {
    if (!data["allways"]) data["allways"] = [];
    data["allways"].push({ text, done: false });
  }

  saveData(data);
  input.value = "";
  render();
}

function toggleTask(type, index) {
  const data = getData();
  const key = getDateKey(currentDate);

  if (type === "du") {
    data[key].du[index].done = !data[key].du[index].done;
  } else {
    data["allways"][index].done = !data["allways"][index].done;
  }

  saveData(data);
  render();
}

function changeDay(offset) {
  currentDate.setDate(currentDate.getDate() + offset);
  render();
}

render();