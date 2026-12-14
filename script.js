// =====================
// ABOUT ME POPUP
// =====================

const aboutBox = document.getElementById("about-box");
const openButton = document.getElementById("open-about");
const closeButton = document.getElementById("close-about");

// open the popup when the name is clicked
openButton.addEventListener("click", function () {
  aboutBox.showModal();
});

// close the popup with the X button
closeButton.addEventListener("click", function () {
  aboutBox.close();
});

// close the popup when clicking outside of the box
aboutBox.addEventListener("click", function (event) {
  const box = aboutBox.getBoundingClientRect();

  const clickedOutside =
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom;

  if (clickedOutside) {
    aboutBox.close();
  }
});
