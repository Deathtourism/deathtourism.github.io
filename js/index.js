const pages = {
  Home: "../index.html",
  About: "../about.html",
  Writeups: "../writeups.html",
  Journal: "../journal.html",
};

for (const [id, path] of Object.entries(pages)) {
  const item = document.getElementById(id);

  if (item) {
    item.addEventListener("click", () => {
      const isInsideContents = window.location.pathname
        .toLowerCase()
        .includes("/contents/");

      const destination = isInsideContents
        ? path
        : path.replace("../", "./");

      window.location.href = new URL(destination, document.baseURI).href;
    });
  }
}
