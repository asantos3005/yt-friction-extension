
console.log("main.js loaded!");

const pushState = history.pushState;

const replaceState = history.replaceState;

history.replaceState = function(state, title, url) {
  replaceState.apply(this, arguments);
  window.dispatchEvent(new Event('urlchange'));
};

history.pushState = function(state, title, url) {
  pushState.apply(this, arguments);
  window.dispatchEvent(new Event('urlchange'));
}

window.addEventListener('urlchange', () => {
  console.log("URL changed to:", location.href);
  injectPopup();
});

window.addEventListener('popstate', () => {
  console.log("URL changed via back/forward:", location.href);
  injectPopup();
});

injectPopup();
