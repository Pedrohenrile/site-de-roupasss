document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartButton = document.querySelector('.cart-button');
    const cartContainer = document.getElementById('cart-container');
    const cartCountSpan = document.getElementById('cart-count');
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const closeCartButton = document.getElementById('close-cart');

    let cart = [];
const checkoutButton = document.querySelector('.checkout-button');

    // Redireciona para a página de finalização de compra
    checkoutButton.addEventListener('click', () => {
        // Em uma aplicação real, você passaria os dados do carrinho para a próxima página
        // Ex: localStorage.setItem('cartItems', JSON.stringify(cart));
        window.location.href = 'finalizar-compra.html';
    });
    // Função para atualizar a visualização do carrinho
    function updateCart() {
        cartItemsDiv.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsDiv.innerHTML = '<p>O carrinho está vazio.</p>';
        } else {
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <span>${item.name}</span>
                    <span>R$ ${item.price.toFixed(2)}</span>
                `;
                cartItemsDiv.appendChild(itemElement);
                total += item.price;
            });
        }
        
        cartCountSpan.textContent = cart.length;
        cartTotalSpan.textContent = total.toFixed(2);
    }

    // Função para abrir o carrinho
    cartButton.addEventListener('click', () => {
        cartContainer.classList.add('show');
    });

    // Função para fechar o carrinho
    closeCartButton.addEventListener('click', () => {
        cartContainer.classList.remove('show');
    });

    // Adiciona o produto ao carrinho quando o botão "Comprar" é clicado
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = parseFloat(productCard.querySelector('p').textContent.replace('R$ ', '').replace(',', '.'));

            const product = {
                name: productName,
                price: productPrice
            };

            cart.push(product);
            updateCart();
            
            // Opcional: mostrar uma mensagem de sucesso
            alert(`"${productName}" adicionado ao carrinho!`);
        });
    });

    updateCart(); // Chama a função para inicializar o carrinho na página
});

