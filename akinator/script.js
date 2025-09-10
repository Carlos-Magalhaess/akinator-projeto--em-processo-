// Lista de animais com características
let animals = [
  { name: "Cachorro", fur: true, legs: 4, water: false },
  { name: "Gato", fur: true, legs: 4, water: false },
  { name: "Tubarão", fur: false, legs: 0, water: true },
  { name: "Pinguim", fur: false, legs: 2, water: true },
  { name: "Cobra", fur: false, legs: 0, water: false },
  { name: "Elefante", fur: false, legs: 4, water: false },
  { name: "Sapo", fur: false, legs: 4, water: true },
  { name: "Águia", fur: false, legs: 2, water: false },
  { name: "Cavalo", fur: true, legs: 4, water: false },
  { name: "Peixe-palhaço", fur: false, legs: 0, water: true }
];

// Perguntas baseadas nas características dos animais
const questions = [
  { text: "O animal tem pelo?", key: "fur" },
  { text: "O animal tem 4 patas?", key: "legs", value: 4 },
  { text: "O animal vive na água?", key: "water" },
  { text: "O animal tem 2 patas?", key: "legs", value: 2 },
  { text: "O animal não tem patas?", key: "legs", value: 0 }
];

let currentAnimals = [];
let currentQuestion = 0;

window.onload = () => {
  resetGame();
};

// Função que mostra os animais na tela
function showAnimals() {
  const list = document.getElementById("animal-list");
  list.innerHTML = "";
  currentAnimals.forEach(animal => {
    const li = document.createElement("li");
    li.textContent = animal.name;
    list.appendChild(li);
  });
}

// Função que faz a próxima pergunta
function askNextQuestion() {
  // Se só restar um animal, exibe o resultado
  if (currentAnimals.length === 1) {
    showResult(`Seu animal é: ${currentAnimals[0].name}`);
    return;
  }

  // Se acabou as perguntas, mostra os que restaram
  if (currentQuestion >= questions.length) {
    const names = currentAnimals.map(a => a.name).join(", ");
    showResult(`Não tenho certeza... talvez seja: ${names}`);
    return;
  }

  const question = questions[currentQuestion];
  document.getElementById("question-text").textContent = question.text;
  document.getElementById("question-box").classList.remove("hidden");
}

// Função que trata a resposta do usuário
function answerQuestion(answer) {
  const question = questions[currentQuestion];

  // Filtra os animais de acordo com a resposta do usuário
  currentAnimals = currentAnimals.filter(animal => {
    if (question.key === "legs") {
      return answer
        ? animal.legs === question.value
        : animal.legs !== question.value;
    } else {
      return animal[question.key] === answer;
    }
  });

  currentQuestion++;
  askNextQuestion();
}

// Mostra o resultado final
function showResult(text) {
  document.getElementById("question-box").classList.add("hidden");
  document.getElementById("result-box").classList.remove("hidden");
  document.getElementById("result-text").textContent = text;
}

// Recomeça o jogo
function resetGame() {
  currentAnimals = [...animals]; // Clona a lista original
  currentQuestion = 0;
  document.getElementById("result-box").classList.add("hidden");
  document.getElementById("question-box").classList.remove("hidden");
  showAnimals();
  askNextQuestion();
}