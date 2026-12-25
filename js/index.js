const siteRoot = "https://deathtourism.github.io/";

const pages = {
  Home: "index.html",
  About: "about.html",
  Writeups: "writeups.html",
  Journal: "journal.html"
};

Object.entries(pages).forEach(([id, page]) => {
  const item = document.getElementById(id);

  if (item) {
    item.style.cursor = "pointer";

    item.addEventListener("click", () => {
      window.location.href = new URL(page, siteRoot).href;
    });
  }
});
