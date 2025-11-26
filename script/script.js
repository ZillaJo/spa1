document.addEventListener("DOMContentLoaded", () => {
  const contentDiv = document.getElementById("content");
  const dynamicMenu = document.getElementById("dynamicMenus");

  const pages = {
    home: `
        <div class="home">
            <div class="left">
                <h1>Welcome Dear <span>Customer</span></h1>
                <p>With us, luxury is within your reach</p>
                <p>Thank you for choosing us and for the trust you've placed in us</p>
            </div>
            <div class="right">
                <img src="pictures/home_image.jpg" alt="home-image">
            </div>
        </div>
    `,

    about: `
        <div class="about">
            <div class="about-image">
                <img src="pictures/about_img.jpg" alt="about-image">
            </div>
        
            <div class="about-text">    
                    <h2>About Us</h2>
                    <h3>We are the best in the market</h3>
                    <p>Our company is dedicated to providing top-quality products that combine style, comfort, and durability. We believe in offering our customers the best shopping experience possible, with a wide range of options to suit every taste and preference. Our team is passionate about fashion and committed to helping you find the perfect pieces to enhance your wardrobe. Thank you for choosing us as your go-to destination for all things fashion!</p>
            </div>
        </div>
        `,

    products: `
        <div class="wrapper">

            <div id="search-container">
                <input type="text" id="searchInput" placeholder="Search for products..." />
                <button id="search">Search</button>
            </div>

            <div id="buttons">
                <button class="button-value" onclick="filterProduct('all')">All</button>
                <button class="button-value" onclick="filterProduct('Topwear')">Topwear</button>
                <button class="button-value" onclick="filterProduct('Bottomwear')">Bottomwear</button>
                <button class="button-value" onclick="filterProduct('Jacket')">Jacket</button>
                <button class="button-value" onclick="filterProduct('Watch')">Watch</button>
            </div>

            <div id="products"></div>
        </div>
    `,

    contact: `
        <div class="contact">
          <h1>Contact <span>Us</span></h1>
          <div class="contactcontent">
          <form id="contactform">
            <div class="input-group">
              <label for="name">Your complete Name</label>
              <input type="text" id="name" placeholder="Your name here" required>
            </div>  

            <div class="input-group">
              <label for="email">Enter your Email</label>
              <input type="email" id="email" placeholder="Your Email here" required>
            </div> 

            <div class="input-group">
              <label for="message">Write your Message</label>
              <textarea id="message" placeholder="Your Message Here" required></textarea>
            </div> 

            <button type="submit">SEND</button>
          </form>  

          <p id="status"></p>
          </div>
        </div>
    `,
  };

  // ================= MENU DYNAMIQUE =================
  window.addEventListener("load", () => {
    let i = 0;
    for (let key in pages) {
      let li = document.createElement("li");
      li.innerHTML = `<a href="#${key}" class="${
        i === 0 ? "active" : ""
      }">${key}</a>`;
      dynamicMenu.appendChild(li);
      i++;
    }
  });

  // ================= NAVIGATION =================
  window.addEventListener("hashchange", () => {
    loadPage(window.location.hash);
    setActiveLink();
  });

  function loadPage(hash) {
    const page = hash.replace("#", "") || "home";
    contentDiv.innerHTML = pages[page] || pages.home;

    if (page === "products") {
      setTimeout(() => {
        createProducts();
        attachSearchListener();
      }, 0);
    }
  }

  loadPage(window.location.hash);
  setActiveLink();

  function setActiveLink() {
    const links = document.querySelectorAll("#dynamicMenus a");
    links.forEach((link) => link.classList.remove("active"));

    const current = window.location.hash || "#home";
    const activeLink = document.querySelector(`a[href="${current}"]`);
    if (activeLink) activeLink.classList.add("active");
  }
});

// ===================== BASE DE DONNEES PRODUITS =====================
let products = {
  data: [
    {
      productName: "Regular white T-Shirt",
      category: "Topwear",
      price: "30",
      image: "pictures/white-tshirt.jpeg",
    },
    {
      productName: "Beige Short Skirt",
      category: "Bottomwear",
      price: "49",
      image: "pictures/short-skirt.jpeg",
    },
    {
      productName: "Sporty Smart Watch",
      category: "Watch",
      price: "99",
      image: "pictures/smartwatch.jpeg",
    },
    {
      productName: "Basic Knitted Top",
      category: "Topwear",
      price: "59",
      image: "pictures/knitted-top.jpeg",
    },
    {
      productName: "Black Leather Jacket",
      category: "Jacket",
      price: "129",
      image: "pictures/black-leather-jacket.jpeg",
    },
    {
      productName: "Stylish Pink Trousers",
      category: "Bottomwear",
      price: "89",
      image: "pictures/pink-trousers.jpeg",
    },
    {
      productName: "Brown Men's Jacket",
      category: "Jacket",
      price: "189",
      image: "pictures/brown-jacket.jpeg",
    },
    {
      productName: "Comfy Gray Pants",
      category: "Bottomwear",
      price: "49",
      image: "pictures/comfy-gray-pant.jpeg",
    },
  ],
};

// ===================== CREATION PRODUITS =====================
function createProducts() {
  const productsContainer = document.getElementById("products");
  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  for (let item of products.data) {
    let card = document.createElement("div");
    card.classList.add("card", item.category, "hide");

    let imgContainer = document.createElement("div");
    imgContainer.classList.add("image-container");

    let image = document.createElement("img");
    image.src = item.image;
    imgContainer.appendChild(image);

    card.appendChild(imgContainer);

    let container = document.createElement("div");
    container.classList.add("container");

    let name = document.createElement("h5");
    name.classList.add("product-name");
    name.innerText = item.productName.toUpperCase();

    let price = document.createElement("h6");
    price.innerText = "$" + item.price;

    container.appendChild(name);
    container.appendChild(price);
    card.appendChild(container);

    productsContainer.appendChild(card);
  }

  filterProduct("all");
}

// ===================== FILTRE =====================
function filterProduct(value) {
  let buttons = document.querySelectorAll(".button-value");

  buttons.forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.innerText.toUpperCase() === value.toUpperCase()
    );
  });

  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    if (value === "all") {
      card.classList.remove("hide");
    } else {
      card.classList.toggle("hide", !card.classList.contains(value));
    }
  });
}

// ===================== RECHERCHE =====================
function attachSearchListener() {
  const searchBtn = document.getElementById("search");
  if (!searchBtn) return;

  searchBtn.onclick = () => {
    let searchValue = document
      .getElementById("searchInput")
      .value.toUpperCase();
    let productNames = document.querySelectorAll(".product-name");
    let cards = document.querySelectorAll(".card");

    productNames.forEach((name, index) => {
      cards[index].classList.toggle(
        "hide",
        !name.innerText.includes(searchValue)
      );
    });
  };
}

// ===================== CONTACT =====================

document.addEventListener("DOMContentLoaded", function() {

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const form = document.getElementById("contactform");
  const status = document.getElementById("status");

  if (!form) {
    console.error("Formulaire introuvable !");
    return;
  }

  nameInput.value = localStorage.getItem("name") || "";
  emailInput.value = localStorage.getItem("email") || "";

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);

    status.textContent = "Message envoyé avec succès ✅";
    messageInput.value = "";
  });

});
