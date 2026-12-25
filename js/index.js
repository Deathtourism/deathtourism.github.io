const pages = {
  Home: "./",
  About: "./about.html",
  Writeups: "./writeups.html",
  Journal: "./journal.html",
};

for (const [id, path] of Object.entries(pages)) {
  const item = document.getElementById(id);

  if (item) {
    item.addEventListener("click", () => {
      window.location.href = new URL(path, document.baseURI).href;
    });
  }
}
