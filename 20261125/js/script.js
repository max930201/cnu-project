function bindCart() {
    let list = document.querySelectorAll('.list .item');
    //for 迴圈
    list.forEach(item => {
        item.addEventListener('click', function (event) {
            if (event.target.classList.contains('add')) {
                let itemNew = item.cloneNode(true);
                let listcar = document.querySelectorAll('.cart .item');
                let isExist = false;
                listcar.forEach(cart => {
                    if (cart.getAttribute('data-key') === itemNew.getAttribute('data-key')) {
                        alert('已經加入購物車');
                        isExist = true;
                    }
                });
                if (!isExist) {
                    itemNew.querySelector('.count').min = 0;
                    document.querySelector('.cart').appendChild(itemNew);
                }
            }
        });
    });
}
function loadProducts() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/products");
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            const template = document.querySelector('#product-template');
            const listBox = document.querySelector('.list');

            data.products.forEach(product => {
                const item = template.content.querySelector('.item').cloneNode(true);
                item.setAttribute('data-key', product.id);
                item.querySelector('img').src = "/api/products/" + product.id + "/image";
                item.querySelector('.title').textContent = product.name;
                item.querySelector('.docs').textContent = product.docs;
                item.querySelector('.price').textContent = "$" + product.price;
                listBox.appendChild(item);
            });

            bindCart();
        }
    };
    xhr.send();
}

loadProducts();
document.querySelector('.cart').addEventListener('click', function (event) {
    if (event.target.closest('.remove')) {
        const item = event.target.closest('.item');
        const input = item.querySelector('.count');
        const number = Number(input.value) - 1;

        if (number <= 0) {
            item.remove();
        } else {
            input.value = number;
        }
    }
});
document.querySelector('.cart').addEventListener('input', function (event) {
    if (event.target.classList.contains('count')) {
        if (event.target.value === "0") {
            event.target.closest('.item').remove();
        }
    }
});