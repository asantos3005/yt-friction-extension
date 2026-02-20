//console.log("popup.js loaded!");

function injectPopup() {
  //console.log("injectPopup fired");
  
  // Avoid multiple popups
  if (document.querySelector('#youtube-friction-popup')) return;

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'youtube-friction-popup';
  Object.assign(overlay.style, {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.88)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999999,
    fontFamily: 'Arial, sans-serif'
  });

  // Prompt text
  const prompt = document.createElement('p');
  prompt.textContent = "Why are you watching this video?";
  prompt.style.fontSize = '20px';
  overlay.appendChild(prompt);

  // Input box
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Type your reason here...';
  input.style.padding = '8px';
  input.style.fontSize = '16px';
  input.style.marginTop = '12px';
  overlay.appendChild(input);

  // Submit button (disabled until some text is typed)
  const submit = document.createElement('button');
  submit.textContent = 'Continue';
  submit.disabled = true;
  submit.style.marginTop = '12px';
  submit.style.padding = '8px 16px';
  submit.style.fontSize = '16px';
  overlay.appendChild(submit);

  // Enable button when input is not empty
  input.addEventListener('input', () => {
    submit.disabled = !input.value.trim();
  });

  // Optional delay before allowing click
  const delaySeconds = 8;
  submit.disabled = true;
  const countdown = document.createElement('span');
  countdown.textContent = `Wait ${delaySeconds}s...`;
  countdown.style.marginTop = '8px';
  overlay.appendChild(countdown);

  let counter = delaySeconds;
  const interval = setInterval(() => {
    counter--;
    if (counter > 0) {
      countdown.textContent = `Wait ${counter}s...`;
    } else {
      countdown.textContent = '';
      submit.disabled = !input.value.trim(); // enable if input is not empty
      clearInterval(interval);
    }
  }, 1000);

  // On submit, remove popup
  submit.addEventListener('click', () => {
    console.log("User reason:", input.value);
    overlay.remove();
  });

  // Add overlay to document
  document.body.appendChild(overlay);

  // debugging check if yt actually uses native video element
  const video = document.querySelector('video');
  console.log("Video element exists - Video element:", video);

  //const video = document.querySelector('video');
  if (video) video.pause();
}


// <!-- (A) FULL SCREEN OVERLAY -->
// <div id="fullover"
//      onclick="document.getElementById('fullover').classList.toggle('show')">
//   Click anywhere to close.
// </div>