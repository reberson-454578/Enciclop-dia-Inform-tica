// ======= Alternar tema claro/escuro =======
const themeToggle = document.getElementById("themeToggle");
const htmlRoot = document.documentElement;
const savedTheme = localStorage.getItem("siteTheme");

function applyTheme(theme) {
  if (theme === "dark") {
    htmlRoot.setAttribute("data-theme", "dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    htmlRoot.removeAttribute("data-theme");
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}
try {
  if (savedTheme) applyTheme(savedTheme);
} catch (e) {}

themeToggle.addEventListener("click", () => {
  const isDark = htmlRoot.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("siteTheme", next);
  } catch (e) {}
});

// ======= Menu burger mobile =======
const burger = document.getElementById("burger");
const mainNav = document.getElementById("mainNav");
burger.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => mainNav.classList.remove("open")),
  );

// ======= Tabs dos Sistemas Operacionais =======
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    document
      .querySelectorAll(".tab-panel")
      .forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + tab).classList.add("active");
  });
});

// ======= Busca no site =======
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  document.querySelectorAll("section.topic").forEach((sec) => {
    const text = sec.textContent.toLowerCase();
    sec.classList.toggle("hidden", term.length > 1 && !text.includes(term));
  });
});

// ======= Voltar ao topo =======
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("visible", window.scrollY > 400);
});
toTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

// ======= Quiz =======
const quizData = [
  {
    q: 'Qual dessas peças é o "cérebro" do computador?',
    opts: [
      "Memória RAM",
      "Processador (CPU)",
      "Placa de vídeo",
      "Fonte de alimentação",
    ],
    correct: 1,
    explain:
      "A CPU (Processador) é quem executa todas as instruções — é o cérebro da máquina!",
  },
  {
    q: "O que acontece com os dados da memória RAM quando o computador desliga?",
    opts: [
      "Ficam salvos para sempre",
      "São apagados",
      "Vão para a nuvem automaticamente",
      "Ficam só no teclado",
    ],
    correct: 1,
    explain:
      "A RAM é uma memória volátil: sem energia, ela perde tudo. Por isso a gente salva no SSD/HD!",
  },
  {
    q: "Qual dessas opções é um exemplo de software?",
    opts: ["Mouse", "Placa-mãe", "Google Chrome", "Monitor"],
    correct: 2,
    explain:
      "Google Chrome é um programa — logo, software. Os demais são hardware.",
  },
  {
    q: "O que significa HTTPS no endereço de um site?",
    opts: [
      "Site novo",
      "Site em manutenção",
      "Conexão segura e criptografada",
      "Site fora do ar",
    ],
    correct: 2,
    explain:
      'O "S" do HTTPS é de Seguro — indica que a comunicação é criptografada.',
  },
  {
    q: "Qual atalho do Windows abre o Explorador de Arquivos?",
    opts: ["Win + E", "Ctrl + A", "Alt + F4", "Ctrl + Shift + T"],
    correct: 0,
    explain:
      "Win + E abre direto o Explorador de Arquivos. Um dos atalhos mais úteis!",
  },
  {
    q: "Alguém te mandou um e-mail dizendo que você ganhou um prêmio e pede sua senha. Você deve:",
    opts: [
      "Mandar a senha",
      "Clicar no link",
      "Ignorar e denunciar — parece phishing",
      "Responder com seus dados",
    ],
    correct: 2,
    explain:
      "Clássico golpe de phishing! Nunca forneça dados pessoais por mensagens suspeitas.",
  },
];

let quizIndex = 0;
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizNext = document.getElementById("quizNext");
const quizProgress = document.getElementById("quizProgress");
let answered = false;
let score = 0;

function renderQuiz() {
  const item = quizData[quizIndex];
  quizQuestion.textContent = item.q;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  answered = false;
  quizProgress.textContent = `Pergunta ${quizIndex + 1} / ${quizData.length}`;
  quizNext.textContent =
    quizIndex === quizData.length - 1
      ? 'Ver resultado <i class="fa-solid fa-checkered-flag"></i>'
      : 'Próxima pergunta <i class="fa-solid fa-arrow-right"></i>';

  item.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      if (i === item.correct) {
        btn.classList.add("correct");
        quizFeedback.textContent = "✓ Isso aí! " + item.explain;
        quizFeedback.style.color = "var(--green)";
        score++;
      } else {
        btn.classList.add("wrong");
        quizFeedback.textContent = "✗ Ops! " + item.explain;
        quizFeedback.style.color = "var(--accent)";
        quizOptions.children[item.correct].classList.add("correct");
      }
    });
    quizOptions.appendChild(btn);
  });
}

let finished = false;
function handleNext() {
  if (finished) {
    quizIndex = 0;
    score = 0;
    finished = false;
    renderQuiz();
    return;
  }
  if (!answered) {
    quizFeedback.textContent = "👉 Escolha uma resposta antes de continuar.";
    quizFeedback.style.color = "var(--muted)";
    return;
  }
  if (quizIndex < quizData.length - 1) {
    quizIndex++;
    renderQuiz();
  } else {
    finished = true;
    quizQuestion.textContent = `🎉 Você acertou ${score} de ${quizData.length}!`;
    quizOptions.innerHTML = "";
    const percent = Math.round((score / quizData.length) * 100);
    let msg = "";
    if (percent === 100) msg = "Excelente! Você manja muito de informática! 🏆";
    else if (percent >= 70)
      msg = "Muito bem! Você domina o básico com folga. 💪";
    else if (percent >= 40)
      msg = "Bom começo! Dá uma revisada e tenta de novo. 📚";
    else msg = "Relaxa, bora estudar juntos! Revisita as seções acima. 🌱";
    quizFeedback.textContent = msg;
    quizFeedback.style.color = "var(--ink)";
    quizNext.textContent = "🔄 Recomeçar quiz";
    quizProgress.textContent = "Resultado final";
  }
}
quizNext.addEventListener("click", handleNext);

renderQuiz();
