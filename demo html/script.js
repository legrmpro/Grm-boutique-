const buttonsAcheter = document.querySelectorAll(".btn-acheter");
const listePanier = document.getElementById("liste-panier");
const totalElement = document.getElementById("total");
const viderPanierBtn = document.getElementById("vider-panier");

let total = 0;

// 🛍️ Ajouter un produit au panier
buttonsAcheter.forEach(button => {
  button.addEventListener("click", () => {
    const produit = button.parentElement.querySelector("h3").textContent;
    const prix = parseInt(button.parentElement.querySelector(".prix").textContent);

    const li = document.createElement("li");
    li.textContent = `${produit} - ${prix} F`;
    listePanier.appendChild(li);

    total += prix;
    totalElement.textContent = total;
  });
});

// 🧹 Vider le panier
viderPanierBtn.addEventListener("click", () => {
  listePanier.innerHTML = "";
  total = 0;
  totalElement.textContent = total;
});
let nbArticles = 0;
let totalPrix = 0;

const boutons = document.querySelectorAll('.btn-panier');
const panierInfo = document.querySelector('.panier-info');

boutons.forEach(bouton => {
  bouton.addEventListener('click', () => {
    const produit = bouton.closest('.produit');
    const prix = parseInt(produit.getAttribute('data-prix'));

    nbArticles++;
    totalPrix += prix;

    document.getElementById('nbArticles').textContent = nbArticles;
    document.getElementById('totalPrix').textContent = totalPrix;

    // 💫 Animation du panier
    panierInfo.classList.add('flash');
    setTimeout(() => panierInfo.classList.remove('flash'), 500);
  });
});
