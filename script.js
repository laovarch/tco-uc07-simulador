function navegar(tela) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(tela).classList.add("ativa");
}

function iniciar() {
  localStorage.setItem("tutorialVisto", "true");
  navegar("receita");
}

function consultar() {
  const cnpj = document.getElementById("cnpj").value;

  if (!cnpj) {
    alert("Digite o CNPJ antes de consultar.");
    return;
  }

  document.getElementById("resultado").classList.remove("hidden");
}

function salvar() {
  alert("Cadastro salvo (simulação)");
}

function registrar() {
  alert("Lançamento registrado (simulação)");
}

function abrirPDF(tipo) {
  const viewer = document.getElementById("viewer");

  const arquivos = {
    razo: "docs/razo.pdf",
    diario: "docs/diario.pdf",
    balanco: "docs/balanco.pdf"
  };

  viewer.src = arquivos[tipo];
}