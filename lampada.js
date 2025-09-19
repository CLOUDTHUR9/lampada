const lampada = document.getElementById("lampada");
const botao = document.getElementById("botao");
let acesa = false;

botao.addEventListener("click", () => {
  acesa = !acesa;
  if (acesa) {
    lampada.src = "image/lampada_acesa.jpg"; // imagem da lâmpada acesa
    document.body.style.backgroundColor = "#fdf6d9"; // claro
    botao.textContent = "OFF";
  } else {
    lampada.src = "image/lampada_apagadaaa.jpg"; // imagem da lâmpada apagada
    document.body.style.backgroundColor = "#1a1a1a"; // escuro
    botao.textContent = "ON";
  }
});
