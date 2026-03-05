# Frontend Mentor - FAQ Accordion Solution

This is my solution to the [FAQ Accordion Challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz). This challenge helped me practice DOM manipulation, event handling, and creating interactive UI components.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

Users should be able to:

- Toggle (show/hide) answers when a question is clicked
- Navigate questions and toggle answers using keyboard navigation
- View the layout correctly on different screen sizes (responsive)
- See hover and focus states for interactive elements

### Screenshot

![FAQ Accordion Screenshot](assets/images/preview.png)

### Links

- Solution URL: [Add your solution URL here](https://github.com/BahaaMedhat1/FAQ-accordion)
- Live Site URL: [Add live site URL here](https://bahaamedhat1.github.io/FAQ-accordion/)

## My Process

### Built With

- HTML5 semantic markup
- CSS3 (Flexbox & Grid)
- JavaScript (ES6+)
- DOM manipulation for accordion behavior

### What I Learned

- How to use `closest()` and event delegation to handle click events efficiently
- Toggling classes to show/hide content dynamically
- Ensuring only one FAQ item is open at a time

Example of toggling FAQ item:

```js
const faqListCon = document.querySelector(".faq-list");
const faqItemsEl = document.querySelectorAll(".faq-item");

faqListCon.addEventListener("click", function (event) {
  const targetFaqItem = event.target.closest(".faq-item");
  if (!targetFaqItem) return;

  const targetFaqOpen = targetFaqItem.classList.contains("active");
  faqItemsEl.forEach((el) => el.classList.remove("active"));
  if (!targetFaqOpen) targetFaqItem.classList.add("active");
});
```

## Author

- Frontend Mentor - [@BahaaMedhat1](https://www.frontendmentor.io/profile/BahaaMedhat1)
- GitHub - [BahaaMedhat1](https://github.com/BahaaMedhat1)
- LinkedIn - [Bahaa Wanas](https://www.linkedin.com/in/bahaa-wanas-9797b923a)
