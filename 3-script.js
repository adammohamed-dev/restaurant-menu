const items = [
  { name: "Baba Ghanoush", price: 55, category: "appetizers", desc: "Smoky grilled eggplant with tahini and garlic." },
  { name: "Falafel (Ta'ameya)", price: 40, category: "appetizers", desc: "Crispy fava bean fritters with tahini sauce." },
  { name: "Lentil Soup", price: 45, category: "appetizers", desc: "Warm red lentil soup with lemon and cumin." },
  { name: "Koshari", price: 85, category: "mains", desc: "Rice, lentils, pasta, crispy onions and spicy tomato sauce." },
  { name: "Mixed Grill", price: 280, category: "mains", desc: "Kofta, kebab and chicken with rice and salad." },
  { name: "Molokhia with Chicken", price: 150, category: "mains", desc: "Traditional jute leaf stew served with rice." },
  { name: "Stuffed Pigeon (Hamam Mahshi)", price: 220, category: "mains", desc: "Pigeon stuffed with freekeh, slow cooked." },
  { name: "Om Ali", price: 70, category: "desserts", desc: "Warm pastry pudding with milk, nuts and raisins." },
  { name: "Basbousa", price: 50, category: "desserts", desc: "Semolina cake soaked in sweet syrup." },
  { name: "Rice Pudding", price: 45, category: "desserts", desc: "Creamy rice pudding with cinnamon." },
  { name: "Karkade", price: 35, category: "drinks", desc: "Chilled hibiscus tea." },
  { name: "Sugarcane Juice", price: 40, category: "drinks", desc: "Freshly pressed, served cold." },
  { name: "Turkish Coffee", price: 30, category: "drinks", desc: "Thick and strong, sweetened to your taste." }
];

const menuEl = document.getElementById("menu");
const emptyEl = document.getElementById("empty");
const searchEl = document.getElementById("search");
const tabs = document.querySelectorAll(".tab");
let activeCategory = "all";

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const filtered = items.filter(i =>
    (activeCategory === "all" || i.category === activeCategory) &&
    (i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
  );
  menuEl.innerHTML = filtered.map(i => `
    <article class="card">
      <h3><span>${i.name}</span><span class="price">${i.price} EGP</span></h3>
      <p>${i.desc}</p>
      <span class="badge">${i.category}</span>
    </article>`).join("");
  emptyEl.hidden = filtered.length > 0;
}

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  activeCategory = tab.dataset.category;
  render();
}));
searchEl.addEventListener("input", render);
render();
