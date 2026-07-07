/* =========================================
   SHINE TI — teste.js
   1. Menu mobile (abre/fecha)
   2. Formulário de contato (validação + mensagem)
   ========================================= */


/* -----------------------------------------
   1. MENU MOBILE
----------------------------------------- */

// Pega o botão hamburguer e o menu (nav)
const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

// Ao clicar no botão, alterna a classe "ativo" no menu
botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("ativo");
});

// Fecha o menu automaticamente ao clicar em algum link (bom para celular)
const linksMenu = document.querySelectorAll("nav a");

linksMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("ativo");
  });
});


/* -----------------------------------------
   2. FORMULÁRIO DE CONTATO
----------------------------------------- */

const formulario = document.getElementById("form-contato");
const mensagemSucesso = document.getElementById("msg-sucesso");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  // Pega os valores digitados pelo usuário
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  // Validação simples: campos não podem estar vazios
  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos antes de enviar.");
    return; // para a função aqui se faltar algo
  }

  // Se passou na validação, mostra a mensagem de sucesso
  mensagemSucesso.textContent = "✅ Mensagem enviada com sucesso! Em breve entraremos em contato.";
  mensagemSucesso.style.display = "block";

  // Limpa o formulário
  formulario.reset();

  // Esconde a mensagem de sucesso depois de 5 segundos
  setTimeout(function () {
    mensagemSucesso.style.display = "none";
  }, 5000);
});
