const faqListCon = document.querySelector(".faq-list");
const faqItemsEl = document.querySelectorAll(".faq-item");

faqListCon.addEventListener("click", function (event) {
  const targetFaqItem = event.target.closest(".faq-item");

  if (!targetFaqItem) return;

  const targetFaqOpen = targetFaqItem.classList.contains("active");

  faqItemsEl.forEach((element) => element.classList.remove("active"));

  if (targetFaqOpen) return;
  targetFaqItem.classList.add("active");
});
