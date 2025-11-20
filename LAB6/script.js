// [
//  { id: 1, name, shortDescription, ... },
//  { id: 1, name, shortDescription, ... },
//  { id: 2, name, shortDescription, ... },
//  { id: 2, name, shortDescription, ... },
// ]

// [
//  { id: 1, name, shortDescription, ..., count: 1 },
//  { id: 2, name, shortDescription, ..., count: 2 },
// ]

// 1. кошик з localStorage
const cart = JSON.parse(localStorage.getItem('cart')) || []

// функція для збереження стану кошика та оновлення лічильника
const updateLocalStorage = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounterDisplay();
}

// функція для оновлення лічильника кошика
const updateCartCounterDisplay = () => {
    const cartCounter = document.querySelector('#cart-counter');
    const sum = cart.reduce((acc, cur) => acc + cur.count, 0);

    if (sum > 0) {
        cartCounter.classList.remove('hide');
        if (sum > 9) {
            cartCounter.textContent = "+9";
        } else {
            cartCounter.textContent = sum;
        }
    } else {
        cartCounter.classList.add('hide');
    }
}

const addCart = (item) => {
    const existedItem = cart.find(el => el.id == item.id)
    if (existedItem) {
        existedItem.count += 1
    } else {
        cart.push({ ...item, count: 1 });
    }
    // Зберігаємо стан та оновлюємо лічильник
    updateLocalStorage(); 
}

const createItem = (item) => {
    //  <div class="item"></div>
    const div = document.createElement('div')
    div.classList.add('item');
    div.setAttribute('item-id', item.id)

    // <div class="item-image" style="--bgURL:url(${item.imageUrl})"></div>
    const image = document.createElement('div')
    image.classList.add('item-image')
    image.style = `--bgURL:url(${item.imageUrl})`

    // <div class="item-title">${item.name}</div>
    const title = document.createElement('div')
    title.classList.add('item-title')
    title.textContent = item.name

    // <div class="item-short-description">${item.shortDescription}</div>
    const description = document.createElement('div')
    description.classList.add('item-short-description')
    description.textContent = item.shortDescription

    // <div class="item-rating"></div>
    const bottom = document.createElement('div')
    bottom.classList.add('item-bottom')

    // <div class="item-rating"></div>
    const rating = document.createElement('div')
    rating.classList.add('item-rating')
    rating.textContent = `Rating: ${item.rating}`

    // <div class="item-rating"></div>
    const availableCount = document.createElement('div')
    availableCount.classList.add('item-available-count')
    availableCount.textContent = `Count: ${item.availableCount}`
    
    // <div class="item-price"></div>
    const price = document.createElement('div')
    price.classList.add('item-price')
    price.textContent = `${item.price} ${item.currency}`

    const add = document.createElement('div')
    add.classList.add('item-add')
    add.textContent = `Add to cart`
    
    // Встановлюємо disabled стан при ініціалізації
    if (item.availableCount == 0) {
        add.classList.add('disabled')
    }

    add.addEventListener('click', () => {
        if (item.availableCount == 0) {
            return;
        }

        addCart(item)

        item.availableCount -= 1
        availableCount.textContent = `Count: ${item.availableCount}`

        if (item.availableCount == 0) {
            add.classList.add('disabled')
        }
    })

    bottom.append(rating)
    bottom.append(availableCount)
    bottom.append(price)
    bottom.append(add)

    div.appendChild(image)
    div.appendChild(title)
    div.appendChild(description)
    div.appendChild(bottom)


    return div
}

const setCategoryValues = (data) => {
    const allCategories = data.map(el => el.category)
    const allCategoriesSet = new Set(allCategories)
    const uniqueCategories = [...allCategoriesSet]

    const categoryNode = document.querySelector('.category select')

    uniqueCategories.forEach(category => {
        const option = document.createElement('option')
        option.textContent = category
        option.value = category

        categoryNode.appendChild(option)
    })
}

const setExtraFunctions = (data) => {
    const allExtraFunctions = data.flatMap(el => el.extraFunctions)
    const uniqueExtraFunctions = [...new Set(allExtraFunctions)]

    const container = document.querySelector('.extra-functions-container')

    uniqueExtraFunctions.forEach(extra => {
        const label = document.createElement('label')
        const span = document.createElement('span')
        span.textContent = extra;

        const input = document.createElement('input')
        input.type = 'checkbox'
        input.setAttribute('data', extra)

        label.appendChild(input)
        label.appendChild(span)

        container.appendChild(label)
    })
}

const getAllSelectedExtraFunctions = () => {
    const selectedCheckbox = document.querySelectorAll(
        '.extra-functions-container input[type="checkbox"]:checked'
    )
    const extraFunctions = []
    selectedCheckbox.forEach(checkbox => {
        extraFunctions.push(
            checkbox.getAttribute('data')
        )
    })
    return extraFunctions
}

// 2. збір усіх параметрів фільтрації
const getAllFilterParams = () => {
    const searchInput = document.querySelector('#search-input');
    const priceMinInput = document.querySelector('#price-min');
    const priceMaxInput = document.querySelector('#price-max');
    const categorySelect = document.querySelector('.category select');
    const ratingRadio = document.querySelector('input[name="rating-selector"]:checked');

    return {
        searchText: searchInput.value.trim().toLowerCase(),
        priceMin: parseInt(priceMinInput.value) || 0,
        priceMax: parseInt(priceMaxInput.value) || Infinity,
        category: categorySelect.value, 
        rating: ratingRadio ? parseInt(ratingRadio.value) : 0, 
        extraFunctions: getAllSelectedExtraFunctions()
    };
}

// 2. фільтрація
const filterItems = (data) => {
    const params = getAllFilterParams();
    const {
        searchText,
        priceMin,
        priceMax,
        category,
        rating,
        extraFunctions
    } = params;

    data.forEach(el => {
        const item = document.querySelector(`.item[item-id="${el.id}"]`);
        let isVisible = true;

        // 1. Фільтр за пошуком
        if (searchText.length) {
            const isTextInName = el.name.toLowerCase().includes(searchText);
            const isTextInShorDescription = el.shortDescription.toLowerCase().includes(searchText);
            if (!isTextInName && !isTextInShorDescription) {
                isVisible = false;
            }
        }

        // 2. Фільтр за ціною
        if (isVisible) {
             const min = priceMin || 0;
             const max = priceMax || Infinity;
             if (el.price < min || el.price > max) {
                isVisible = false;
            }
        }
        
        // 3. Фільтр за категорією
        if (isVisible && category !== 'all' && el.category !== category) {
            isVisible = false;
        }

        // 4. Фільтр за рейтингом
        if (isVisible && el.rating < rating) {
            isVisible = false;
        }

        // 5. Фільтр за додатковими функціями
        if (isVisible && extraFunctions && extraFunctions.length) {
            const result = extraFunctions.every(extra => el.extraFunctions.includes(extra))
            if (!result) {
                isVisible = false;
            }
        }

        if (isVisible) {
            item.classList.remove('hide');
        } else {
            item.classList.add('hide');
        }
    })
}

// 2. налаштування фільтрів
const setupFilters = (data) => {
    const filterElements = [
        document.querySelector('#search-input'),
        document.querySelector('#price-min'),
        document.querySelector('#price-max'),
        document.querySelector('.category select'),
        ...document.querySelectorAll('input[name="rating-selector"]'),
        ...document.querySelectorAll('.extra-functions-container input[type="checkbox"]')
    ];

    filterElements.forEach(element => {
        const eventType = (element.type === 'text' || element.type === 'number') ? 'keyup' : 'change';
        
        element.addEventListener(
            eventType,
            () => filterItems(data)
        );
    });
}

// 3. функція для оновлення доступної кількості на картці
const updateItemAvailabeCount = (id, count) => {
    const countElement = document.querySelector(`.item[item-id="${id}"] .item-available-count`);
    const addButton = document.querySelector(`.item[item-id="${id}"] .item-add`);

    if (countElement) {
        countElement.textContent = `Count: ${count}`;
    }
    
    if (addButton) {
        if (count === 0) {
            addButton.classList.add('disabled');
        } else {
            addButton.classList.remove('disabled');
        }
    }
}

// 3. Функція для видалення товару з кошика (оновлює availableCount та localStorage)
const removeItemFromCart = (itemId, countToRemove, data, cartViewItem) => {
    const index = cart.findIndex(el => el.id === itemId);
    if (index === -1) return;

    // Збільшуємо доступну кількість товару
    const renderItem = data.find(el => el.id === itemId);
    if (renderItem) {
        renderItem.availableCount += countToRemove;
        updateItemAvailabeCount(itemId, renderItem.availableCount);
    }
    
    // Видаляємо з кошика
    cart.splice(index, 1);
    
    // Оновлюємо відображення та localStorage
    setTotalPrice();
    updateLocalStorage();
    
    // Видаляємо елемент з вікна перегляду
    if (cartViewItem) {
        cartViewItem.remove();
    }
}

// 3. Функція для збільшення/зменшення кількості товару в кошику
const changeCartItemCount = (itemId, change, data, cartViewItem, cartViewItemCountValue, cartViewItemTotalItemPrice) => {
    const itemInCart = cart.find(el => el.id === itemId);
    const renderItem = data.find(el => el.id === itemId);

    if (!itemInCart || !renderItem) return;

    // Збільшення кількості
    if (change > 0) {
        if (renderItem.availableCount > 0) {
            itemInCart.count += change;
            renderItem.availableCount -= change;
        } else {
            return; // Немає доступного товару для додавання
        }
    } 
    // Зменшення кількості
    else if (change < 0) {
        if (itemInCart.count > 1) {
            itemInCart.count += change; // Зменшення на 1
            renderItem.availableCount -= change; // Збільшення доступної кількості на 1
        } else {
            // Якщо кількість досягла 1 і ми намагаємось зменшити, видаляємо товар
            removeItemFromCart(itemId, itemInCart.count, data, cartViewItem);
            return; 
        }
    }
    
    // Оновлення відображення
    cartViewItemCountValue.textContent = itemInCart.count;
    cartViewItemTotalItemPrice.textContent = (itemInCart.count * itemInCart.price).toFixed(2);
    updateItemAvailabeCount(itemId, renderItem.availableCount);
    setTotalPrice();
    updateLocalStorage();
}

const createViewItem = (item, data) => {
    const cartViewItem = document.createElement('div')
    cartViewItem.classList.add('cart-view-item')

    const cartViewItemImage = document.createElement('div')
    cartViewItemImage.classList.add('image')
    cartViewItemImage.style = `--bgImg: url('${item.imageUrl}')`

    const cartViewItemName = document.createElement('div')
    cartViewItemName.classList.add('name')
    cartViewItemName.textContent = item.name

    const cartViewItemPrice = document.createElement('div')
    cartViewItemPrice.classList.add('price')
    cartViewItemPrice.textContent = item.price

    const itemCount = item.count
    const cartViewItemCount = document.createElement('div')
    cartViewItemCount.classList.add('count')
    const cartViewItemCountDec = document.createElement('div')
    cartViewItemCountDec.classList.add('decrease-count')
    cartViewItemCountDec.textContent = "-"
    const cartViewItemCountValue = document.createElement('div')
    cartViewItemCountValue.classList.add('count-value')
    cartViewItemCountValue.textContent = itemCount
    const cartViewItemCountInc = document.createElement('div')
    cartViewItemCountInc.classList.add('increase-count')
    cartViewItemCountInc.textContent = "+"
    
    // 3. Обробники для кнопок +/-
    cartViewItemCountDec.addEventListener('click', () => {
         changeCartItemCount(item.id, -1, data, cartViewItem, cartViewItemCountValue, cartViewItemTotalItemPrice);
    });
    
    cartViewItemCountInc.addEventListener('click', () => {
         changeCartItemCount(item.id, 1, data, cartViewItem, cartViewItemCountValue, cartViewItemTotalItemPrice);
    });
    
    cartViewItemCount.append(
        cartViewItemCountDec,
        cartViewItemCountValue,
        cartViewItemCountInc
    )

    const cartViewItemTotalItemPrice = document.createElement('div')
    cartViewItemTotalItemPrice.classList.add("total-item-price")
    cartViewItemTotalItemPrice.textContent = (itemCount * item.price).toFixed(2)

    const cartViewItemRemoveItem = document.createElement('div')
    cartViewItemRemoveItem.classList.add('remove-item')
    const cartViewItemRemoveItemImg = document.createElement('img')
    cartViewItemRemoveItemImg.src = "./img/delete.png"
    
    // 3. обробник для видалення
    cartViewItemRemoveItemImg.addEventListener('click', () => {
        removeItemFromCart(item.id, item.count, data, cartViewItem);
    })
    
    cartViewItemRemoveItem.appendChild(cartViewItemRemoveItemImg)

    cartViewItem.append(
        cartViewItemImage,
        cartViewItemName,
        cartViewItemPrice,
        cartViewItemCount,
        cartViewItemTotalItemPrice,
        cartViewItemRemoveItem,
    )
    return cartViewItem
}

const setTotalPrice = () => {
    let totalPrice = 0
    for (const el of cart) {
        totalPrice += el.count * el.price
    }

    document.querySelector('#total-price-value')
        .textContent = totalPrice.toFixed(2)
}

// 4. Ініціалізація сторінки
const restoreInitialAvailableCounts = (data) => {
    cart.forEach(cartItem => {
        const itemInRenderData = data.find(el => el.id === cartItem.id);
        
        if (itemInRenderData) {
            itemInRenderData.availableCount -= cartItem.count;
            
            if (itemInRenderData.availableCount < 0) {
                 itemInRenderData.availableCount = 0;
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', async () => {

    const response = await fetch('./electronic_items_dataset.json')
    const data = await response.json()
    const items = document.querySelector('.items')
    
    // 4. Відновлення доступної кількості з урахуванням кошика
    restoreInitialAvailableCounts(data);

    data.forEach(el => {
        const div = createItem(el)
        items.appendChild(div)
    })

    setCategoryValues(data)
    setExtraFunctions(data)

    setupFilters(data)
    
    // 1. Оновлення лічильника кошика при завантаженні
    updateCartCounterDisplay();

    const cartViewWrapper = document.querySelector('.cart-view-wrapper')
    const cartViewList = document.querySelector('.cart-view-list')

    const closeCart = () => {
        cartViewWrapper.classList.add('hide')
    }

    const openCart = () => {
        cartViewWrapper.classList.remove('hide')
    }

    document.querySelector('.blur')
        .addEventListener('click', () => {
            closeCart()
        })

    document.querySelector('#cart-view-close')
        .addEventListener('click', () => {
            closeCart()
        })

    document.querySelector('.cart > div')
        .addEventListener('click', () => {
            cartViewList.innerHTML = ''

            const cartViewItems = cart.map(item => {
                return createViewItem(item, data)
            })
            cartViewList.append(...cartViewItems)

            setTotalPrice()

            openCart()
        })

    document.querySelector('.loader')
        .classList.add('hide')
})