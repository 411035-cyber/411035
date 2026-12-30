const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartCount = document.getElementById("cartCount");
const cartSummary = document.getElementById("cartSummary");
const cartItems = document.getElementById("cartItems");
const addButtons = [...document.querySelectorAll(".add-button")];
const filters = [...document.querySelectorAll(".filter")];
const projects = [...document.querySelectorAll(".project-card")];

let shortlist = [];

function openDrawer() {
  cartDrawer.classList.add("open");
  drawerOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  closeCart.focus();
}

function closeDrawer() {
  cartDrawer.classList.remove("open");
  drawerOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartButton.focus();
}

function renderCart() {
  cartCount.textContent = shortlist.length;
  cartSummary.textContent = `${shortlist.length} ${shortlist.length === 1 ? "project" : "projects"}`;

  if (!shortlist.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span>＋</span>
        <p>No projects yet</p>
        <small>Add a project to build your shortlist.</small>
      </div>`;
    return;
  }

  cartItems.innerHTML = shortlist.map((project) => `
    <div class="cart-item">
      <div>
        <h3>${project.name}</h3>
        <p>${project.type}</p>
      </div>
      <button class="remove-item" type="button" data-id="${project.id}" aria-label="移除 ${project.name}">×</button>
    </div>`).join("");
}

cartButton.addEventListener("click", openDrawer);
closeCart.addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeDrawer();
});

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const project = {
      id: button.dataset.id,
      name: button.dataset.name,
      type: button.dataset.type
    };
    const existingIndex = shortlist.findIndex((item) => item.id === project.id);

    if (existingIndex >= 0) {
      shortlist.splice(existingIndex, 1);
      button.classList.remove("added");
    } else {
      shortlist.push(project);
      button.classList.add("added");
    }
    renderCart();
  });
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;

  shortlist = shortlist.filter((item) => item.id !== removeButton.dataset.id);
  const button = addButtons.find((item) => item.dataset.id === removeButton.dataset.id);
  if (button) button.classList.remove("added");
  renderCart();
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    projects.forEach((project) => {
      const categories = project.dataset.category.split(" ");
      project.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

window.addEventListener("scroll", () => {
  document.querySelector(".nav-wrap").classList.toggle("scrolled", window.scrollY > 20);
});
