/*
Animação "Scroll Reveal" (Revelar ao Rolar)
Isso usa a API "IntersectionObserver" para detectar
quando um elemento entra na tela.
*/

// 1. Seleciona todos os elementos que queremos animar
const elementosEscondidos = document.querySelectorAll('.hidden');

// 2. Cria o "observador"
const observador = new IntersectionObserver((entradas) => {
    // Loop por cada "entrada" (elemento) que está sendo observada
    entradas.forEach((entrada) => {
        // Se o elemento ESTÁ visível na tela (isIntersecting)
        if (entrada.isIntersecting) {
            // Adiciona a classe 'show' para ativar a animação CSS
            entrada.target.classList.add('show');
        } else {
            // Opcional: Remove a classe se sair da tela (para animar de novo)
            // entrada.target.classList.remove('show');
        }
    });
});

// 3. Pede ao observador para "observar" cada um dos nossos elementos escondidos
elementosEscondidos.forEach((el) => observador.observe(el));