/* ZUST FITNESS website interactions — Vanilla JavaScript only. */
"use strict";

// CUSTOMIZE: Update the WhatsApp number in international format (India: 91 + 10 digits).
const WHATSAPP_NUMBER = "919041295565";
// CUSTOMIZE: Instagram profile URL is also set in index.html.
const INSTAGRAM_URL = "https://www.instagram.com/zust_fitness/";

// Every plan contains a full seven-day sample. Foods are flexible ideas, not a prescribed clinical diet.
const dietPlans = {
  weightLoss: {
    title: "Weight loss",
    intro: "A balanced sample week with vegetables, protein and sensible portions. Avoid crash dieting; choose portions that support your health and activity.",
    days: [
      ["Monday","Oats + curd","Dal, 1–2 rotis, salad","Fruit + roasted chana","Paneer/tofu, vegetables, roti"],
      ["Tuesday","Besan chilla + curd","Rajma, rice portion, salad","Buttermilk + fruit","Vegetable soup + dal + roti"],
      ["Wednesday","Vegetable poha + peanuts","Chole, roti, cucumber","Sprouts chaat","Grilled paneer/tofu + vegetables"],
      ["Thursday","Dalia + milk/curd","Mixed dal, roti, sabzi","Apple + nuts","Moong khichdi + curd + salad"],
      ["Friday","Idli + sambar","Paneer/tofu bhurji, roti","Roasted makhana","Chickpea salad + vegetable soup"],
      ["Saturday","Eggs or tofu + toast","Kadhi, rice portion, sabzi","Curd + berries/fruit","Dal + seasonal vegetables + roti"],
      ["Sunday","Stuffed veg paratha + curd","Home-cooked meal, balanced plate","Fruit + handful of nuts","Light paneer/tofu wrap + salad"]
    ]
  },
  muscleGain: {
    title: "Muscle gain",
    intro: "Pair progressive strength training with enough total food, protein and recovery. Increase portions gradually according to appetite and progress.",
    days: [
      ["Monday","Oats, milk, banana + eggs/tofu","Rice, dal, chicken/paneer, vegetables","Curd + banana","Roti, paneer/chicken, potatoes, salad"],
      ["Tuesday","Besan chilla + curd + fruit","Rajma-rice + curd","Milk smoothie + peanuts","Egg/tofu bhurji, roti, sabzi"],
      ["Wednesday","Poha + sprouts + milk","Chole, rice/roti, paneer","Greek-style curd + fruit","Chicken/paneer, rice, vegetables"],
      ["Thursday","Dalia in milk + nuts","Dal, roti, soy/paneer, salad","Banana + peanut butter toast","Khichdi, curd, extra tofu/paneer"],
      ["Friday","Idli-sambar + eggs/tofu","Chicken/soy chunks, rice, vegetables","Lassi/curd + nuts","Paneer curry, roti, potatoes"],
      ["Saturday","Whole-grain toast + omelette/tofu","Mixed beans, rice, curd","Milk + banana + oats","Fish/chicken/paneer, roti, vegetables"],
      ["Sunday","Paratha + curd + eggs/tofu","Balanced home meal with protein","Fruit + trail mix","Dal, paneer/soy, rice or roti"]
    ]
  },
  weightGain: {
    title: "Healthy weight gain",
    intro: "Use regular meals and nutrient-dense snacks. Add energy with nuts, dairy, seeds, rice or healthy oils while keeping meals varied.",
    days: [
      ["Monday","Peanut-butter toast, milk, banana","Rice, dal, paneer, ghee as desired","Nuts + dates + curd","Roti, potato-paneer, vegetables"],
      ["Tuesday","Aloo paratha + curd","Rajma-rice + salad + curd","Banana milkshake","Chole, rice/roti, paneer"],
      ["Wednesday","Oats in milk + nuts + fruit","Chicken/soy, rice, vegetables","Cheese/paneer sandwich","Dal, roti, potato sabzi, curd"],
      ["Thursday","Poha with peanuts + lassi","Kadhi-rice + paneer/tofu","Dates, nuts, milk","Pasta or rice with beans and vegetables"],
      ["Friday","Egg/tofu sandwich + milk","Chole, roti, rice, curd","Fruit smoothie + seeds","Paneer curry, roti, potatoes"],
      ["Saturday","Dalia, milk, banana, almonds","Dal, rice, soy/paneer, vegetables","Peanut chikki + curd","Home-style meal with a protein serving"],
      ["Sunday","Stuffed paratha + curd","Favourite balanced meal + protein","Milk smoothie + nuts","Khichdi with extra dal, paneer and curd"]
    ]
  },
  vegetarian: {
    title: "Vegetarian",
    intro: "A varied vegetarian sample featuring lentils, beans, dairy, soy, nuts and whole grains. Include a reliable protein source at meals.",
    days: [
      ["Monday","Paneer-stuffed chilla","Dal, roti, seasonal sabzi","Curd + fruit","Tofu stir-fry + rice"],
      ["Tuesday","Oats, milk, seeds","Rajma-rice + salad","Roasted chana","Paneer bhurji + roti"],
      ["Wednesday","Idli-sambar","Chole + roti + cucumber","Lassi + nuts","Moong dal khichdi + curd"],
      ["Thursday","Vegetable upma + peanuts","Soy chunks curry + rice","Sprouts chaat","Palak paneer + roti"],
      ["Friday","Dalia + milk","Mixed dal + rice + vegetables","Fruit + peanut butter","Tofu/paneer wrap + salad"],
      ["Saturday","Besan chilla + curd","Kadhi, rice, beans","Makhana + milk","Vegetable pulao + raita + paneer"],
      ["Sunday","Paratha + curd","Soya/paneer biryani + salad","Fruit + nuts","Dal, roti, sabzi + curd"]
    ]
  },
  highProtein: {
    title: "High protein",
    intro: "Protein-rich meal examples for active people. Mix vegetarian and non-vegetarian choices as preferred; total needs depend on body size and activity.",
    days: [
      ["Monday","Eggs or tofu + Greek-style curd","Chicken/paneer, dal, rice","Milk + roasted chana","Paneer/tofu + roti + vegetables"],
      ["Tuesday","Besan chilla + curd","Rajma + extra curd + rice","Soy nuts / sprouts","Egg curry or tofu curry + roti"],
      ["Wednesday","Oats + milk + whey if suitable","Chicken/soy chunks + rice + salad","Cottage cheese/paneer","Dal + paneer bhurji + roti"],
      ["Thursday","Paneer scramble + toast","Chole + curd + roti","Milk + peanuts","Fish/chicken/tofu + vegetables"],
      ["Friday","Idli-sambar + eggs/tofu","Dal, soy/paneer, rice","Curd + fruit","Chicken/paneer salad wrap"],
      ["Saturday","Greek-style curd, oats, seeds","Soya curry + rice + salad","Roasted chana + milk","Eggs/tofu + potato + vegetables"],
      ["Sunday","Moong chilla + paneer filling","Balanced meal with beans or lean protein","Paneer cubes / curd","Dal, chicken/paneer, roti + sabzi"]
    ]
  }
};

// WhatsApp CTA helper. The user clicks first; then the browser opens WhatsApp.
function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-join]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const selectedPlan = button.dataset.plan ? ` I'm interested in ${button.dataset.plan}.` : "";
    openWhatsApp(`Hello ZUST FITNESS! I'd like to know about joining the gym.${selectedPlan}`);
  });
});

// Mobile navigation: close after a section link is selected.
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Fill the seven-day diet modal with safe DOM text (no user-provided HTML).
const dietModal = document.getElementById("dietModal");
const mealPlan = document.getElementById("mealPlan");
const modalTitle = document.getElementById("modalTitle");
const modalIntro = document.getElementById("modalIntro");
let lastFocusedElement = null;

function closeDietModal() {
  dietModal.classList.remove("open");
  dietModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}
document.querySelectorAll("[data-diet]").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = dietPlans[button.dataset.diet];
    if (!plan) return;
    lastFocusedElement = button;
    modalTitle.textContent = plan.title + " diet plan";
    modalIntro.textContent = plan.intro;
    mealPlan.replaceChildren();
    plan.days.forEach(([day, breakfast, lunch, snack, dinner]) => {
      const card = document.createElement("article");
      card.className = "day-card";
      const heading = document.createElement("h3");
      heading.textContent = day;
      card.appendChild(heading);
      [["Breakfast", breakfast], ["Lunch", lunch], ["Snack", snack], ["Dinner", dinner]].forEach(([label, food]) => {
        const line = document.createElement("p");
        const strong = document.createElement("b");
        strong.textContent = label + ": ";
        line.append(strong, document.createTextNode(food));
        card.appendChild(line);
      });
      mealPlan.appendChild(card);
    });
    dietModal.classList.add("open");
    dietModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    dietModal.querySelector(".modal-close").focus();
  });
});
dietModal.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeDietModal);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dietModal.classList.contains("open")) closeDietModal();
});

// Contact form validation; a successful submit creates a pre-filled WhatsApp enquiry.
const contactForm = document.getElementById("contactForm");
const formError = document.getElementById("formError");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.textContent = "";
  if (!contactForm.checkValidity()) {
    formError.textContent = "Please enter your name and a valid phone number.";
    contactForm.reportValidity();
    return;
  }
  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const interest = document.getElementById("interest").value;
  const message = document.getElementById("message").value.trim();
  if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
    formError.textContent = "Please check your name and enter at least 10 digits for your phone.";
    return;
  }
  openWhatsApp(`Hello ZUST FITNESS! My name is ${name}. My phone number is ${phone}. I'm interested in: ${interest}.${message ? ` Message: ${message}` : ""}`);
});

// Smooth reveal animation with a fallback for browsers without IntersectionObserver.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Active nav link and current year.
const sectionLinks = [...document.querySelectorAll(".nav-links a")];
const pageSections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sectionLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  pageSections.forEach((section) => sectionObserver.observe(section));
}
document.getElementById("year").textContent = new Date().getFullYear();

// Keep Instagram destination in one clearly editable variable if adding JS-powered links later.
void INSTAGRAM_URL;
