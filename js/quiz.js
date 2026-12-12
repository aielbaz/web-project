let questions = [
  "Which HTML element creates the largest heading?",
  "Which CSS property adds space between the content and the border?",
  "Which CSS value turns an element into a flex container?",
  "Which JavaScript method attaches an event handler to an element?",
  "Which event happens when an input field loses focus?"
];

let options = [
  ["<h6>", "<h1>", "<head>", "<header>"],
  ["margin", "padding", "spacing", "outline"],
  ["display: flex", "position: flex", "float: flex", "flex: container"],
  ["addEventListener()", "attachEvent()", "getElementById()", "createElement()"],
  ["click", "focus", "blur", "submit"]
];

let answers = [1, 1, 0, 0, 2];

let quizBox = document.getElementById("quizBox");
let scoreBox = document.getElementById("score");

function buildQuiz() {
  quizBox.innerHTML = "";
  scoreBox.innerHTML = "";

  for (let q = 0; q < questions.length; q++) {
    let card = document.createElement("div");
    card.className = "card shadow-sm mb-4";
    card.id = "question" + q;

    let body = document.createElement("div");
    body.className = "card-body";

    let title = document.createElement("h2");
    title.className = "h6 mb-3";
    title.textContent = (q + 1) + ". " + questions[q];
    body.appendChild(title);

    for (let o = 0; o < options[q].length; o++) {
      let wrapper = document.createElement("div");
      wrapper.className = "form-check mb-2";

      let input = document.createElement("input");
      input.className = "form-check-input";
      input.type = "radio";
      input.name = "q" + q;
      input.id = "q" + q + "o" + o;
      input.value = o;

      let label = document.createElement("label");
      label.className = "form-check-label";
      label.htmlFor = input.id;
      label.textContent = options[q][o];

      wrapper.appendChild(input);
      wrapper.appendChild(label);
      body.appendChild(wrapper);
    }

    card.appendChild(body);
    quizBox.appendChild(card);
  }
}

function checkAnswers() {
  let score = 0;

  for (let q = 0; q < questions.length; q++) {
    let card = document.getElementById("question" + q);
    let chosen = document.querySelector('input[name="q' + q + '"]:checked');

    card.classList.remove("border-success", "border-danger");
    card.classList.add("border-start", "border-5");
    if (chosen !== null && Number(chosen.value) === answers[q]) {
      score++;
      card.classList.add("border-success");
    } else {
      card.classList.add("border-danger");
    }
  }

  let style = "danger";
  if (score >= 4) {
    style = "success";
  } else if (score >= 3) {
    style = "warning";
  }

  scoreBox.innerHTML = '<div class="alert alert-' + style + '">You scored <strong>' +
    score + ' / ' + questions.length + '</strong></div>';
}

document.getElementById("checkBtn").addEventListener("click", checkAnswers);
document.getElementById("retryBtn").addEventListener("click", buildQuiz);

buildQuiz();
