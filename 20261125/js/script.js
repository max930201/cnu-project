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
                document.querySelector('.cart').appendChild(itemNew);
            }
        }
    });
});
