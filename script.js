const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

const cookieBanner = document.querySelector("[data-cookie-banner]");
const cookieAccept = document.querySelector("[data-cookie-accept]");

if (cookieBanner && localStorage.getItem("gemoCookieAccepted") !== "yes") {
  cookieBanner.classList.add("show");
}

if (cookieAccept) {
  cookieAccept.addEventListener("click", () => {
    localStorage.setItem("gemoCookieAccepted", "yes");
    cookieBanner.classList.remove("show");
  });
}

const fallbackDishes = [
  {
    "name": "ხრაშუნა კარტოფილის და ყველის ბურთები",
    "description": "ხრაშუნა კარტოფილის ბურთები გადამდნარი ყველის შიგთავსით.",
    "price": "8.50₾",
    "image": "pictures/Picture1.png"
  },
  {
    "name": "ქათმის ხრაშუნა ნაგეთსი",
    "description": "ხრაშუნა ქათმის ფილე, რომელსაც ტყემლის სოუსი ახლავს.",
    "price": "10.00₾",
    "image": "pictures/Picture4.png"
  },
  {
    "name": "ღომის კროკეტები პიტნით",
    "description": "ღომისგან მომზადებული ხრაშუნა კროკეტები პიტნის მსუბუქი არომატით.",
    "price": "5.50₾",
    "image": "pictures/Picture5.png"
  },
  {
    "name": "ახალი ბოსტნეულის სალათი",
    "description": "ახალი ჯანსაღი ბოსტენეულის სალათი.",
    "price": "9.00₾",
    "image": "pictures/Picture6.png"
  },
  {
    "name": "კუპატდოგი",
    "description": "კუპატი, რბილი ფუნთუშა და სპეციალურად შერჩეული სოუსების კომბინაცია.",
    "price": "4.00₾",
    "image": "pictures/Picture7.png"
  },
  {
    "name": "სენდვიჩი ღორის ხორცით ",
    "description": "რბილ პურში მოთავსებული ნაზი ღორის ხორცი, ბოსტნეული და სოუსი.",
    "price": "9.50₾",
    "image": "pictures/Picture8.png"
  },
  {
    "name": "გემო ბურგერი (საფირმო) – საქონლის ხორცით",
    "description": "საქონლის ხორცის კატლეტი, ახალი ბოსტნეული, ყველი და ჩვენი საფირმო სოუსი.",
    "price": "8.00₾",
    "image": "pictures/Picture9.png"
  },
  {
    "name": "გემო ბურგერი (საფირმო) – ქათმის ხორცით",
    "description": "ქათმის ფილე, ახალი ბოსტნეული, ყველი და საფირმო სოუსი.",
    "price": "11.00₾",
    "image": "pictures/Picture10.png"
  },
  {
    "name": "საქონლის ტაკო",
    "description": "ტორტილაში გახვეული საქონლის ხორცი, ახალი ბოსტნეული და სოუსი.",
    "price": "7.50₾",
    "image": "pictures/Picture11.png"
  },
  {
    "name": "თევზის ვრეპი",
    "description": "თევზი, ახალი ბოსტნეული და მსუბუქი სოუსი ლავაშში.",
    "price": "10.50₾",
    "image": "pictures/Picture12.png"
  },
  {
    "name": "პროტეინ ვრეპი",
    "description": "ცილებით მდიდარი ვრეპი ახალი ინგრედიენტებით.",
    "price": "12.00₾",
    "image": "pictures/Picture13.png"
  },
  {
    "name": "ფეიხოას ნაყინი (ექსკლუზიური)",
    "description": "ფეიხოას არომატით მომზადებული ხელნაკეთი ნაყინი.",
    "price": "8.75₾",
    "image": "pictures/Picture14.png"
  },
  {
    "name": "შავი ნამცხვარი (Brown)",
    "description": "რბილი შოკოლადის ნამცხვარი ინტენსიური კაკაოს გემოთი.",
    "price": "6.50₾",
    "image": "pictures/Picture15.png"
  },
  {
    "name": "ვანილის შუ კარამელის გულით",
    "description": "ჰაეროვანი შუ ვანილის კრემით და კარამელის შიგთავსით.",
    "price": "6.00₾",
    "image": "pictures/Picture16.png"
  },
  {
    "name": "დარიჩინიანი ფუნთუშა",
    "description": "რბილი ფუნთუშა დარიჩინის არომატით",
    "price": "4.50₾",
    "image": "pictures/Picture17.png"
  }
];

async function loadMenu() {
  const menuList = document.querySelector("#menu-list");

  if (!menuList) {
    return;
  }

  try {
    const response = await fetch("menu.json");
    const dishes = await response.json();
    renderMenu(dishes);
  } catch (error) {
    renderMenu(fallbackDishes);
  }
}

function renderMenu(dishes) {
  const menuList = document.querySelector("#menu-list");
  menuList.innerHTML = "";

  dishes.slice(0, 15).forEach((dish) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <img src="${dish.image}" alt="${dish.name}">
      <div class="menu-card-body">
        <div>
          <h2>${dish.name}</h2>
          <p>${dish.description}</p>
        </div>
        <strong>${dish.price}</strong>
      </div>
    `;
    menuList.appendChild(card);
  });
}

loadMenu();
