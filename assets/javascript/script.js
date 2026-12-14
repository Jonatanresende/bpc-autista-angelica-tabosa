const WHATSAPP = "5585998453929";
const MENSAGEM = "Olá! Vim pelo site e quero tirar dúvidas sobre o BPC/LOAS para pessoa autista.";

document.querySelectorAll(".js-wa").forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;
});

document.getElementById("ano").textContent = new Date().getFullYear();

// Anima os elementos quando entram na tela
const alvos = document.querySelectorAll(".revela, .blocos");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.2 });
  alvos.forEach((el) => observador.observe(el));

  // O botão flutuante só aparece depois do primeiro botão sair da tela
  const flutuante = document.querySelector(".wa-fixo");
  new IntersectionObserver(([hero]) => {
    flutuante.classList.toggle("visivel", !hero.isIntersecting);
    document.querySelector(".topo").classList.toggle("rolou", !hero.isIntersecting);
  }, { threshold: 0.35 }).observe(document.querySelector(".hero"));
} else {
  alvos.forEach((el) => el.classList.add("visivel"));
  document.querySelector(".wa-fixo").classList.add("visivel");
}
