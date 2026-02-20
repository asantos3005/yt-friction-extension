
//console.log("main.js loaded!");

//TODO: Attempt to find non-polling option to detect click on new video.

let lastUrl = location.href;

setInterval(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    injectPopup();
  }
}, 300);

// Call on main for inital load of youtube too.
injectPopup();