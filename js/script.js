// Interactive Photo Gallery — clicking, hovering or tabbing to a
// thumbnail swaps the big image, like the original course gallery.

var selected = 0; // index of the clicked thumbnail

// Show a thumbnail's photo in the big view.
function showImage(thumb) {
  var img = thumb.querySelector('img');
  var big = document.querySelector('#theImage');
  big.setAttribute('src', img.getAttribute('src'));
  big.setAttribute('alt', img.getAttribute('alt'));
  document.querySelector('#caption').textContent =
    thumb.getAttribute('data-caption');
}

// Restore the big view to the currently selected thumbnail.
function resetImage() {
  var thumbs = document.querySelectorAll('.thumb');
  showImage(thumbs[selected]);
}

// Mouse listeners: the onmouseover / onmouseleave pattern.
function handleMouseOver(event) {
  showImage(event.currentTarget);
}

function handleMouseOut(event) {
  resetImage();
}

// Keyboard listeners: same pattern, for onfocus / onblur events.
function handleFocus(event) {
  showImage(event.currentTarget);
}

function handleBlur(event) {
  resetImage();
}

// Click a thumbnail to keep it in the big view.
function handleClick(event) {
  var thumbs = document.querySelectorAll('.thumb');
  selected = Array.prototype.indexOf.call(thumbs, event.currentTarget);
  showImage(event.currentTarget);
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
  var thumbs = document.querySelectorAll('.thumb');
  for (var i = 0; i < thumbs.length; i++) {
    thumbs[i].addEventListener('mouseover', handleMouseOver);
    thumbs[i].addEventListener('mouseleave', handleMouseOut);
    thumbs[i].addEventListener('focus', handleFocus);
    thumbs[i].addEventListener('blur', handleBlur);
    thumbs[i].addEventListener('click', handleClick);
  }
  addTabindex();
});