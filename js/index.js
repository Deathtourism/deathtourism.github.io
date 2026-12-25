
const insideContents = window.location.pathname
  .toLowerCase()
  .includes("/contents/");

const root = insideContents ? "../" : "./";

const pages = {
  Home: `${root}index.html`,
  About: `${root}about.html`,
  Writeups: `${root}writeups.html`,
  Journal: `${root}Journal.html`,
};

for (const [id, path] of Object.entries(pages)) {
  const item = document.getElementById(id);

  if (item) {
    item.addEventListener("click", () => {
      window.location.href = new URL(path, document.baseURI).href;
    });
  }
}
