// -----------------------------
// INICIALIZAÇÃO
// -----------------------------
const form = document.getElementById("product-form");
const productList = document.getElementById("product-list");

// Carrega produtos existentes no localStorage
let products = JSON.parse(localStorage.getItem("menuItems")) || [];

// -----------------------------
// FUNÇÃO PARA SALVAR NO LOCALSTORAGE
// -----------------------------
function saveProducts() {
  localStorage.setItem("menuItems", JSON.stringify(products));
}

// -----------------------------
// RENDERIZAR LISTA DE PRODUTOS
// -----------------------------
function renderAdminList() {
  if (products.length === 0) {
    productList.innerHTML = `<p style="text-align:center;color:#777;">Nenhum produto cadastrado ainda.</p>`;
    return;
  }

  productList.innerHTML = products.map(item => `
    <div class="menu-card">
      <img src="${item.image || 'https://source.unsplash.com/800x600/?food'}" alt="${item.name}">
      <div class="card-content">
        <h3>${item.name}</h3>
        <p><strong>Categoria:</strong> ${item.category}</p>
        <p><strong>Preço:</strong> R$ ${item.price.toFixed(2)}</p>
        <p class="card-description" style="font-size:0.9rem;color:#555;">${item.description}</p>
        <button class="delete-btn" onclick="deleteProduct(${item.id})">Excluir</button>
      </div>
    </div>
  `).join("");
}

// -----------------------------
// FUNÇÃO PARA ADICIONAR PRODUTO
// -----------------------------
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const category = document.getElementById("category").value;
  const price = parseFloat(document.getElementById("price").value);
  const description = document.getElementById("description").value.trim();
  const image = document.getElementById("image").value.trim();

  if (!name || !category || !price || !description) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }

  const newProduct = {
    id: Date.now(), // gera ID único
    name,
    category,
    price,
    description,
    image
  };

  products.push(newProduct);
  saveProducts();
  renderAdminList();
  form.reset();

  alert("✅ Produto adicionado com sucesso!");
});

// -----------------------------
// EXCLUIR PRODUTO
// -----------------------------
function deleteProduct(id) {
  if (confirm("Tem certeza que deseja excluir este produto?")) {
    products = products.filter(p => p.id !== id);
    saveProducts();
    renderAdminList();
  }
}

// -----------------------------
// RENDER INICIAL
// -----------------------------
renderAdminList();
