// Interactive Photo Gallery — mouse and keyboard interactivity.

// Enlarge a figure (used by both mouse and keyboard events).
function enlarge(figure) {
  figure.classList.add('enlarged');
}

// Return a figure to normal size.
function shrink(figure) {
  figure.classList.remove('enlarged');
}

// Mouse listeners: the onmouseover / onmouseleave pattern.
function handleMouseOver(event) {
  enlarge(event.currentTarget);
}

function handleMouseOut(event) {
  shrink(event.currentTarget);
}

// Keyboard listeners: same pattern, for onfocus / onblur events.
function handleFocus(event) {
  enlarge(event.currentTarget);
}

function handleBlur(event) {
  shrink(event.currentTarget);
}

// New function called by the onload event: adds the tabindex
// attribute to every figure so it can be reached by keyboard.
function addTabindex() {
  console.log('onload fired: adding tabindex to every figure');
  var figures = document.querySelectorAll('figure');
  for (var i = 0; i < figures.length; i++) {
    figures[i].setAttribute('tabindex', '0');
  }
}

// Attach all listeners once the page is fully loaded.
window.addEventListener('load', function () {
  var figures = document.querySelectorAll('figure');
  for (var i = 0; i < figures.length; i++) {
    figures[i].addEventListener('mouseover', handleMouseOver);
    figures[i].addEventListener('mouseleave', handleMouseOut);
    figures[i].addEventListener('focus', handleFocus);
    figures[i].addEventListener('blur', handleBlur);
  }
  addTabindex();
});