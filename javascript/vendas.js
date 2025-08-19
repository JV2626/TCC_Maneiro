// Configuração do Firebase (necessária para autenticação)
const firebaseConfig = {
    apiKey: "AIzaSyAKTwMCe5sUPoZz5jwSYV1WiNmGjGxNxY8",
    authDomain: "tcciwill.firebaseapp.com",
    projectId: "tcciwill",
    storageBucket: "tcciwill.appspot.com",
    messagingSenderId: "35460029082",
    appId: "1:35460029082:web:90ae52ac65ff355d8f9d23"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// --- SEÇÃO DE AUTENTICAÇÃO E LOGOUT (COM FIREBASE) ---

// Função de Logout
const logout = () => {
    auth.signOut().then(() => {
        window.location.href = "index.html";
    });
};

// Adiciona evento aos botões de logout
document.getElementById("logoutBtnNav").addEventListener("click", logout);
document.getElementById("logoutBtnDropdown").addEventListener("click", logout);

// Verifica se o usuário está logado
auth.onAuthStateChanged((user) => {
    if (!user) {
        // Se não estiver logado, redireciona para a página de login
        window.location.href = "login.html";
    } else {
        // Opcional: Você pode usar o nome do usuário logado se quiser
        console.log("Usuário autenticado:", user.displayName || user.email);
    }
});


// --- SEÇÃO DE CARREGAMENTO DE PRODUTOS (COM LOCAL STORAGE) ---

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');
    const loader = document.getElementById('loader');

    const loadProductsFromLocalStorage = () => {
        productGrid.innerHTML = ''; // Limpa a grade de produtos

        try {
            const productsJSON = localStorage.getItem('produtos');
            // Converte o JSON para um array. Se não houver nada, cria um array vazio.
            const products = productsJSON ? JSON.parse(productsJSON) : [];

            // PRIMEIRO, verifica se o array de produtos está vazio.
            if (products.length === 0) {
                // CASO 1: Não há produtos.
                loader.style.display = 'none'; // Garante que o loader não seja exibido.
                productGrid.innerHTML = "<p>Nenhum serviço encontrado. Clique em 'Novo Serviço' para cadastrar o primeiro!</p>";
                return; // Encerra a função aqui.
            }

            // CASO 2: Existem produtos para carregar.
            // Agora sim, mostramos o loader.
            loader.style.display = 'flex'; 
            
            // O processamento é rápido, mas o loader aparecerá enquanto os cards são criados.
            products.forEach((product) => {
                const imageUrl = product.imagem || 'https://via.placeholder.com/400x250?text=Sem+Imagem';
                const precoFormatado = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco);
                const card = document.createElement('div');
                card.classList.add('product-card');
                card.setAttribute('data-id', product.id);

                let ratingHtml = '';
                if (product.avaliacao && product.avaliacao > 0) {
                    ratingHtml = `
                        <div class="product-rating">
                            <i class="fas fa-star filled"></i>
                            <span>${product.avaliacao.toFixed(1)}</span>
                        </div>`;
                } else {
                    ratingHtml = '<div class="product-rating-none">Sem avaliação</div>';
                }

                card.innerHTML = `
                    <div class="product-image-container">
                        <img src="${imageUrl}" alt="${product.nome}" class="product-image">
                        <div class="product-price">${precoFormatado}</div>
                    </div>
                    <div class="product-info">
                        <div class="product-seller">
                            <span>${product.vendedor || 'Vendedor não informado'}</span>
                        </div>
                        <p class="product-title">${product.descricao}</p>
                        <div class="product-meta">
                            ${ratingHtml}
                        </div>
                    </div>
                `;
                productGrid.appendChild(card);
            });

            // Após o loop terminar e todos os produtos serem adicionados, escondemos o loader.
            loader.style.display = 'none';

        } catch (error) {
            loader.style.display = 'none';
            console.error("Erro ao carregar produtos do Local Storage: ", error);
            productGrid.innerHTML = "<p>Ocorreu um erro ao carregar os serviços.</p>";
        }
    };

    // Chama a função para carregar os produtos do Local Storage
    loadProductsFromLocalStorage();
});