const TELEGRAM_LINK = "https://t.me/Fluffy_Manager";

const PRODUCT_PRICE = 15.99;


const PRODUCTS = [
    {
        id: "solana",
        name: "Solana NEW",
        price: 15.99,
        image: "./images/solana.png",
        description: "Жидкость Solana 30мл / 5% с насыщенными вкусами.",
        flavours: [
            "Pina Colada",
            "Double Apple",
            "Bubble Cherry",
            "Strawberry Kiwi",
            "Strawberry Gummy",
            "Mixed Berry"
        ]
    },

    {
        id: "vozol",
        name: "Vozol",
        price: 15.99,
        image: "./images/vozol-Photoroom.png",
        description: "Жидкость Vozol 30мл / 5% с насыщенным вкусом.",
        flavours: [
            "Berry Peach",
            "Mint Ice",
            "Strawberry Kiwi",
            "Love 777"
        ]
    },

    {
        id: "elfliq",
        name: "ELFLIQ",
        price: 15.99,
        image: "./images/elfliq-nic-salts-30ml-Photoroom.png",
        description: "Жидкость ELFLIQ 30мл / 5% с яркими вкусами.",
        flavours: [
            "Fizzy Cherry",
            "Jasmine Raspberry",
            "Sour Watermelon Gummy",
            "Green Grape Rosa",
            "Sour Apple",
            "Grape"
        ]
    },

    {
        id: "xros-cartridges",
        name: "XROS",
        price: 4.99,
        image: "./images/xros-cartridges.webp",
        description: "Картриджи XROS 2мл / 6Ω. 1 шт. — 5€, 4 шт. — 16€.",
        flavours: [
            "6Ω"
        ]
    }
];





let cart = [];




const productsContainer =
    document.querySelector("#products");

const cartCount =
    document.querySelector("#cartCount");

const cartTotal =
    document.querySelector("#cartTotal");

const cartModal =
    document.querySelector("#cartModal");

const cartItems =
    document.querySelector("#cartItems");

const modalProducts =
    document.querySelector("#modalProducts");

const modalTotal =
    document.querySelector("#modalTotal");

const toast =
    document.querySelector("#toast");



const infoOverlay =
    document.querySelector("#infoOverlay");

const openInfo =
    document.querySelector("#openInfo");

const closeInfo =
    document.querySelector("#closeInfo");


function openInfoPanel() {

    if (!infoOverlay) return;

    infoOverlay.classList.add("active");

    document.body.style.overflow = "hidden";
}


function closeInfoPanel() {

    if (!infoOverlay) return;

    infoOverlay.classList.remove("active");

    document.body.style.overflow = "";
}


if (openInfo) {

    openInfo.addEventListener(
        "click",
        openInfoPanel
    );

}


if (closeInfo) {

    closeInfo.addEventListener(
        "click",
        closeInfoPanel
    );

}


if (infoOverlay) {

    infoOverlay.addEventListener(
        "click",
        (event) => {

            if (event.target === infoOverlay) {

                closeInfoPanel();

            }

        }
    );

}


document.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Escape") {

            closeInfoPanel();

        }

    }
);




const openCartButton =
    document.querySelector("#openCart");

const closeCartButton =
    document.querySelector("#closeCart");

const telegramButton =
    document.querySelector("#telegramOrder");




function renderProducts() {

    if (!productsContainer) return;

    productsContainer.innerHTML = "";


    PRODUCTS.forEach(product => {

        const card =
            document.createElement("article");


        card.className =
            "product-card";


        card.innerHTML = `

            <div class="image-box">

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>


            <h2 class="product-name">
                ${product.name}
            </h2>


            <p class="product-description">
                ${product.description}
            </p>


            <div class="product-price">
                ${product.price.toFixed(2)}€
            </div>


            <div class="flavour-title">
                Нажмите чтобы выбрать вкус
            </div>


            <div class="flavour-list">

                ${product.flavours.map(flavour => `

                    <div class="flavour-item">

                        <span class="flavour-name">
                            ${flavour}
                        </span>

                        <button
                            class="add-button"
                            data-product="${product.id}"
                            data-flavour="${flavour}"
                        >
                            +
                        </button>

                    </div>

                `).join("")}

            </div>

        `;


        productsContainer.appendChild(card);

    });


    activateAddButtons();

}



function activateAddButtons() {

    const buttons =
        document.querySelectorAll(".add-button");


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const productId =
                    button.dataset.product;

                const flavour =
                    button.dataset.flavour;


                addToCart(
                    productId,
                    flavour
                );

            }
        );

    });

}



function addToCart(productId, flavour) {

    const product =
        PRODUCTS.find(
            item => item.id === productId
        );


    if (!product) return;


    cart.push({

        id:
            Date.now() +
            Math.random(),

        product:
            product.name,

        productId:
            product.id,

        flavour:
            flavour,

        price:
            product.price

    });


    updateCart();


    showToast(
        "Товар добавлен в корзину"
    );

}



function isXros(item) {

    return (
        item.productId === "xros-cartridges" ||
        item.product === "XROS"
    );

}





function getXrosPrice(quantity) {

    if (quantity <= 0) {
        return 0;
    }


    const packsOfFour =
        Math.floor(quantity / 4);


    const remaining =
        quantity % 4;


    return (
        packsOfFour * 16 +
        remaining * 5
    );

}



function getTotal() {

    let total = 0;

    let xrosCount = 0;


    cart.forEach(item => {

        if (isXros(item)) {

            xrosCount++;

        } else {

            total +=
                Number(item.price) || 0;

        }

    });



    total +=
        getXrosPrice(xrosCount);


    return total;

}



function updateCart() {

    const total =
        getTotal();


    if (cartCount) {

        cartCount.textContent =
            `${cart.length} товаров`;

    }


    if (cartTotal) {

        cartTotal.textContent =
            `${total.toFixed(2)}€`;

    }


    if (modalProducts) {

        modalProducts.textContent =
            cart.length;

    }


    if (modalTotal) {

        modalTotal.textContent =
            `${total.toFixed(2)}€`;

    }


    renderCart();

    saveCart();

}



function renderCart() {

    if (!cartItems) return;


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">
                Корзина пока пустая
            </div>

        `;

        return;

    }


    cart.forEach(item => {

        const cartElement =
            document.createElement("div");


        cartElement.className =
            "cart-item";


        let displayPrice =
            Number(item.price) || 0;



        if (isXros(item)) {

            displayPrice = 5.00;

        }


        cartElement.innerHTML = `

            <div class="cart-item-info">

                <div class="cart-item-name">
                    ${item.product}
                </div>

                <div class="cart-item-flavour">
                    ${item.flavour}
                </div>

            </div>


            <div class="cart-item-right">

                <span>
                    ${displayPrice.toFixed(2)}€
                </span>

                <button
                    class="remove-item"
                    data-id="${item.id}"
                >
                    ✕
                </button>

            </div>

        `;


        cartItems.appendChild(cartElement);

    });


    activateRemoveButtons();

}




function activateRemoveButtons() {

    const buttons =
        document.querySelectorAll(
            ".remove-item"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    Number(
                        button.dataset.id
                    );


                removeFromCart(id);

            }
        );

    });

}




function removeFromCart(id) {

    cart =
        cart.filter(
            item =>
                Number(item.id) !== id
        );


    updateCart();

}




function openCart() {

    if (!cartModal) return;

    cartModal.classList.add("active");

}




function closeCart() {

    if (!cartModal) return;

    cartModal.classList.remove("active");

}





if (openCartButton) {

    openCartButton.addEventListener(
        "click",
        openCart
    );

}


if (closeCartButton) {

    closeCartButton.addEventListener(
        "click",
        closeCart
    );

}


if (cartModal) {

    cartModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target === cartModal
            ) {

                closeCart();

            }

        }
    );

}




function createTelegramMessage() {

    let message =

`Здравствуйте!

Хочу заказать:

`;


    cart.forEach(item => {

        message +=
            `• ${item.product} — ${item.flavour}\n`;

    });


    message +=

`

Количество товаров:
${cart.length}

Стоимость:
${getTotal().toFixed(2)}€

Доставка:
Обсудим в переписке.
`;


    return message;

}




if (telegramButton) {

    telegramButton.addEventListener(
        "click",
        () => {

            if (cart.length === 0) {

                showToast(
                    "Корзина пустая"
                );

                return;

            }


            const message =
                createTelegramMessage();


            const telegramURL =
                TELEGRAM_LINK +
                "?text=" +
                encodeURIComponent(message);


            window.open(
                telegramURL,
                "_blank"
            );

        }
    );

}




function showToast(text) {

    if (!toast) return;


    toast.textContent =
        text;


    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 1500);

}




function saveCart() {

    localStorage.setItem(
        "vapeCart",
        JSON.stringify(cart)
    );

}


function loadCart() {

    const savedCart =
        localStorage.getItem(
            "vapeCart"
        );


    if (!savedCart) return;


    try {

        cart =
            JSON.parse(savedCart);



        cart =
            cart.map(item => {

                if (
                    !item.productId &&
                    item.product === "XROS"
                ) {

                    item.productId =
                        "xros-cartridges";

                    item.price =
                        5.00;

                }


                return item;

            });


    } catch {

        cart = [];

    }

}



document.addEventListener(
    "error",
    (event) => {

        if (
            event.target.tagName === "IMG"
        ) {

            event.target.src =
                "./images/no-image.png";

        }

    },
    true
);




function startShop() {

    loadCart();

    renderProducts();

    updateCart();

}



startShop();




const urlParams =
    new URLSearchParams(
        window.location.search
    );


if (
    urlParams.get("info") === "1"
) {

    openInfoPanel();

}
