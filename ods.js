function logar() {
  const user = document.getElementById("usuario").value;
  const pass = document.getElementById("senha").value;
  const msg = document.getElementById("mensagem");

  if(user === "" && pass === "") {
    msg.innerText = "Erro: Nenhum dado inserido.";
    msg.style.color = "red";
  } else if(user === "") {
    msg.innerText = "Erro: Usuário vazio.";
    msg.style.color = "red";
  } else if(pass === "") {
    msg.innerText = "Erro: Senha vazia.";
    msg.style.color = "red";
  } else if(!user.includes("@")) {
    msg.innerText = "Erro: Domínio inválido.";
    msg.style.color = "red";
  } else if(pass.length < 8) {
    msg.innerText = "Erro: Senha muito curta (mín 8 caracteres).";
    msg.style.color = "red";
  } else if(user !== "teste@ods.com" || pass !== "12345678") {
    const r = Math.random();
    if(r < 0.33) msg.innerText = "Erro: Credenciais incorretas.";
    else if(r < 0.66) msg.innerText = "Erro: Conta bloqueada temporariamente.";
    else msg.innerText = "Erro: Servidor não encontrado.";
    msg.style.color = "red";
  } else {
    msg.style.color = "green";
    msg.innerText = "Login bem-sucedido! Redirecionando...";
    setTimeout(() => {
      document.getElementById("loginTela").style.display = "none";
      document.getElementById("conteudoPrincipal").style.display = "block";
    }, 1000);
  }
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;
  const mensagensErro = [
    "Senha incorreta!",
    "Usuário não encontrado!",
    "Domínio inválido!",
    "Conta bloqueada por excesso de tentativas!",
    "Erro 500: Servidor não responde!",
    "Ops! Algo deu errado com o login!"
  ];

  const msg = mensagensErro[Math.floor(Math.random() * mensagensErro.length)];

  document.getElementById("resultadoLogin").innerText = msg;

  setTimeout(() => {
    abrirAba("home");
    document.getElementById("resultadoLogin").innerText = "Bem-vindo! (apesar dos erros!)";
  }, 1500);
}

function abrirAba(id) {
  document.querySelectorAll(".aba").forEach(a => a.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function validarQuiz() {
  let respostas = {
    q1: "resposta1",
    q2: "resposta2",
    q3: "resposta3",
    q4: "resposta4",
    q5: "resposta4"
  };

  let form = document.getElementById("quizForm");
  let acertos = 0;

  if (form.q1.value === respostas.q1) acertos++;
  if (form.q2.value === respostas.q2) acertos++;

  let msg = `Você acertou ${acertos} de 3 questões.`;
  if (acertos === 3) msg += " Parabéns!";
  document.getElementById("resultadoQuiz").innerText = msg;
}