const form = document.getElementById("humor-form");
const inputHumor = document.getElementById("humor");
const humorRegistrado = document.getElementById("humor-registrado");
const btnMensagem = document.getElementById("mensagem-btn");
const mensagemDiv = document.getElementById("mensagem-motivacional");
const imagemDiv = document.getElementById("imagem-humor");
 
const dadosHumor = {
  feliz: {
    mensagens: [
      "Continue espalhando alegria!",
      "Sorrir transforma o dia, ilumina a alma e contagia o mundo ao redor",
      "Hoje é um bom dia para ser feliz e conquistar o que parece impossível"
    ],
    imagem: "https://media.tenor.com/GYxLbWhJDGIAAAAC/feliz.gif"
  },
  triste: {
    mensagens: [
      "Está tudo bem não estar bem. Respire.",
      "Você não está sozinho, tudo vai melhorar.",
      "Permita-se sentir, mas não se esqueça de cuidar de você."
    ],
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeNDGyBOFW7PsmFcRicnODeaP6bwT-iXw4mg&s"
  },
  ansioso: {
    mensagens: [
      "Respire fundo. Você está no controle.",
      "Uma coisa de cada vez. Você consegue.",
      "Acalme sua mente. Tudo vai se encaixar."
    ],
    imagem: "https://tse4.mm.bing.net/th/id/OIP.Y57PnZScJz2UkvyOUzoVmAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
  }
};
 
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const humor = inputHumor.value.toLowerCase().trim();
 
  localStorage.setItem("humor", humor);
  humorRegistrado.textContent = `Humor registrado: ${humor}`;
  mensagemDiv.textContent = "";
  imagemDiv.innerHTML = "";
  inputHumor.value = "";
});
 
btnMensagem.addEventListener("click", function () {
  const humor = localStorage.getItem("humor");
 
  if (!humor) {
    mensagemDiv.textContent = "Por favor, registre seu humor antes.";
    return;
  }
 
  const info = dadosHumor[humor];
 
  if (info) {
    const mensagens = info.mensagens;
    const mensagemAleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
    mensagemDiv.textContent = mensagemAleatoria;
 
    imagemDiv.innerHTML = `<img src="${info.imagem}" alt="Imagem para humor ${humor}">`;
  } else {
    mensagemDiv.textContent = "Humor não reconhecido. Lembre-se: você é importante!";
    imagemDiv.innerHTML = `<img src="https://i.imgur.com/1v3NRCY.png" alt="Humor neutro">`;
  }
});