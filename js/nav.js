document.addEventListener("DOMContentLoaded", () => {
  fetch("/navigation.html")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load navigation");
      }
      return response.text();
    })
    .then((html) => {
      document.getElementById("nav-container").innerHTML = html;
      setActiveLink();
    })
    .catch((error) => {
      console.error(error);
    });
});

function setActiveLink() {
  const currentPage = window.location.pathname;
  const links = document.querySelectorAll(".main-nav a");

  links.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}
