const container = document.querySelector(".home-kitchen");
const header = document.querySelector(".header");
const menuBtn = document.querySelector(".menubtn");
const homebtn = document.querySelector(".homebtn");
const aboutbtn = document.querySelector(".aboutbtn");
const cartContainer = document.querySelector(".cart-container");
const cartItemsCon = document.querySelector(".cart-items");
const cartBtn=document.querySelector(".cart-btn");
const blogBtn=document.querySelector(".blogbtn");
const blogContainer=document.querySelector(".blog-container");
const contactContainer=document.querySelector(".contact-container");
const contactBtn=document.querySelector(".contactbtn");
const searchContainer=document.querySelector(".search-container");
const searchInput=document.querySelector(".search");
console.dir(searchContainer);

function genaratePrize() {
    return Math.floor(Math.random() * 300) + 201;
}

const products = [
    {
        id: 1,
        image: './assests/Products/img1.jpg',
        title: 'Margherita Pizza',
        prize: genaratePrize(),
        rating: 4.5
    },
    {
        id: 2,
        image: './assests/Products/img2.jpg',
        title: 'Pepperoni Pizza',
        prize: genaratePrize(),
        rating: 4.7
    },
    {
        id: 3,
        image: './assests/Products/img3.jpg',
        title: 'Veggie Delight Pizza',
        prize: genaratePrize(),
        rating: 4.2
    },
    {
        id: 4,
        image: './assests/Products/img4.jpg',
        title: 'BBQ Chicken Pizza',
        prize: genaratePrize(),
        rating: 4.8
    },
    {
        id: 5,
        image: './assests/Products/img5.jpg',
        title: 'Cheese Burst Pizza',
        prize: genaratePrize(),
        rating: 4.6
    },
    {
        id: 6,
        image: './assests/Products/img6.jpg',
        title: 'Paneer Tikka Pizza',
        prize: genaratePrize(),
        rating: 4.3
    },
    {
        id: 7,
        image: './assests/Products/img7.jpg',
        title: 'Mexican Green Wave Pizza',
        prize: genaratePrize(),
        rating: 4.4
    },
    {
        id: 8,
        image: './assests/Products/img8.jpg',
        title: 'Farmhouse Pizza',
        prize: genaratePrize(),
        rating: 4.1
    },
    {
        id: 9,
        image: './assests/Products/img9.jpg',
        title: 'Classic Italian Pizza',
        prize: genaratePrize(),
        rating: 4.6
    },
    {
        id: 10,
        image: './assests/Products/img10.jpg',
        title: 'Spicy Veg Pizza',
        prize: genaratePrize(),
        rating: 4.0
    },
    {
        id: 11,
        image: './assests/Products/img11.jpg',
        title: 'Corn Cheese Pizza',
        prize: genaratePrize(),
        rating: 4.3
    },
    {
        id: 12,
        image: './assests/Products/img12.jpg',
        title: 'Cheese Margherita',
        prize: genaratePrize(),
        rating: 4.9
    }
];

function createProductCard(product) {
    const productContainer = document.createElement("div");
    const image = document.createElement("img");
    const content = document.createElement("div");
    const upperDiv = document.createElement("div");
    const lowerDiv = document.createElement("div");
    const title = document.createElement("p");
    const price = document.createElement("p");
    const div1 = document.createElement("div");
    const div2 = document.createElement("div");
    const divSpan1 = document.createElement("div");
    const divSpan2 = document.createElement("div");
    const star = document.createElement("i");
    const span1 = document.createElement("span");
    const span2 = document.createElement("span");
    const span3 = document.createElement("span");
    const cartImg = document.createElement("img");

    productContainer.classList.add("product-container");
    productContainer.setAttribute("data-id", product.id);
    content.classList.add("content");
    upperDiv.classList.add("upper");
    lowerDiv.classList.add("lower");
    star.classList.add("fa-solid", "fa-star");
    div1.classList.add("div1");
    div2.classList.add("div2");
    divSpan1.classList.add("divSpan1");
    divSpan2.classList.add("divSpan2");
    cartImg.classList.add("cartBtn");

    image.setAttribute("src", product.image);
    title.innerText = product.title;
    price.innerText = `₹${product.prize}`;
    span2.innerText = product.rating;
    span3.innerText = "50-60 min";
    cartImg.setAttribute("src", "./assests/addCart.png");

    upperDiv.append(title);
    upperDiv.append(price);

    span1.append(star);
    divSpan1.append(span1);
    divSpan1.append(span2);
    divSpan2.append(span3);
    div1.append(divSpan1);
    div1.append(divSpan2);
    div2.append(cartImg);
    lowerDiv.append(div1);
    lowerDiv.append(div2);

    content.append(upperDiv);
    content.append(lowerDiv);

    productContainer.append(image);
    productContainer.append(content);

    return productContainer;
}


products.forEach((product) => {
    container.append(createProductCard(product));
});


menuBtn.addEventListener("click", () => {
    container.scrollIntoView({ behavior: "smooth" });
});
homebtn.addEventListener("click", () => {
    header.scrollIntoView({ behavior: "smooth" });
});
aboutbtn.addEventListener("click", () => {
    header.scrollIntoView({ behavior: "smooth" });
});
blogBtn.addEventListener("click", () => {
    blogContainer.scrollIntoView({ behavior: "smooth" });
});
contactBtn.addEventListener("click",()=>{
    contactContainer.scrollIntoView({behavior:"smooth"});
});
searchContainer.addEventListener("click",()=>{
    header.scrollIntoView({behavior:"smooth"});
    searchInput.focus();
   
})

const cartItems = [];

container.addEventListener("click", (e) => {
    if (e.target.classList.contains("cartBtn")) {
        const productCart = e.target.closest(".product-container");
        const productId = Number(productCart.getAttribute("data-id"));
        const newCart = products.find((product) => productId === product.id);

        if (newCart) {
            cartItems.push(newCart);
            renderFun();
        }
    }
});

function renderFun() {
    cartItemsCon.innerHTML = "";
    cartItems.forEach((product) => {
        cartItemsCon.append(createProductCard(product));
    });
}

cartBtn.addEventListener("click",()=>{
    cartContainer.scrollIntoView({behavior:"smooth"});
})


