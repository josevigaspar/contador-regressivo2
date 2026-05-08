const botoes = document.querySelectorAll(".botao");
const conteudos = document.querySelectorAll(".conteudo");

const tempos = [
  new Date("2026-12-31 23:59:59"),
  new Date("2026-10-30 23:59:59"),
  new Date("2026-08-30 23:59:59"),
  new Date("2026-06-30 23:59:59")
];

botoes.forEach((botao, indice) => {
  botao.addEventListener("click", () => {
    botoes.forEach(botao => botao.classList.remove("ativo"));
    conteudos.forEach(conteudo => conteudo.classList.remove("ativo"));

    botao.classList.add("ativo");
    conteudos[indice].classList.add("ativo");
  });
});

function calculaTempo(tempoObjetivo) {
  let tempoAtual = new Date();
  let tempoFinal = tempoObjetivo - tempoAtual;

  if (tempoFinal <= 0) {
    return [0, 0, 0, 0];
  }

  let segundos = Math.floor(tempoFinal / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  segundos %= 60;
  minutos %= 60;
  horas %= 24;

  return [dias, horas, minutos, segundos];
}

function atualizaCronometro() {
  for (let i = 0; i < tempos.length; i++) {
    document.getElementById("dias" + i).textContent = calculaTempo(tempos[i])[0];
    document.getElementById("horas" + i).textContent = calculaTempo(tempos[i])[1];
    document.getElementById("min" + i).textContent = calculaTempo(tempos[i])[2];
    document.getElementById("seg" + i).textContent = calculaTempo(tempos[i])[3];
  }
}

atualizaCronometro();
setInterval(atualizaCronometro, 1000);