
const recipeForm = document.getElementById('recipeForm');
const recipeList = document.getElementById('recipeList');
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');

recipeForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('recipeTitle').value.trim();
  const content = document.getElementById('recipeContent').value.trim();

  if (title && content) {
    const recipeItem = document.createElement('div');
    recipeItem.classList.add('recipe-item');
    recipeItem.innerHTML = `<h3>${title}</h3><p>${content}</p>`;
    recipeList.appendChild(recipeItem);

    recipeForm.reset();
  }
});

// Lightbox functionality
document.querySelectorAll('.views-gallery img, .gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  });
});

lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
  lightboxImg.src = '';
});