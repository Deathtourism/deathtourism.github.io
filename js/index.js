
const pages = {
  Home: "index.html",
  About: "about.html",
  Writeups: "writeups.html",
  Journal: "journal.html",
};

const currentPath = window.location.pathname;
const insideContents = currentPath.toLowerCase().includes("/contents/");
const basePath = insideContents
  ? currentPath.substring(0, currentPath.toLowerCase().indexOf("/contents/")) + "/"
  : currentPath.substring(0, currentPath.lastIndexOf("/") + 1);

for (const [id, page] of Object.entries(pages)) {
  const item = document.getElementById(id);

  if (item) {
    item.addEventListener("click", () => {
      window.location.href = basePath + page;
    });
  }
}
