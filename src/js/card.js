// card.js - módulo simple de prueba
export function createCard(title, text) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<h3>${title}</h3><p>${text}</p>`;
  return card;
}
