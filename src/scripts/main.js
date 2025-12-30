'use strict';

// Get references to the main image and the thumbnail container
const largeImg = document.getElementById('largeImg');
const thumbs = document.getElementById('thumbs');

// Event delegation: listen for clicks on the entire thumbnail list
thumbs.addEventListener('click', function (e) {
  e.preventDefault(); // Prevent default link behavior

  let link = null;

  if (e.target.tagName === 'IMG') {
    link = e.target.closest('a');
  } else if (e.target.tagName === 'A') {
    link = e.target;
  }

  // If a link was clicked, update the main image
  if (link) {
    largeImg.src = link.href;
    largeImg.alt = link.title;
  }
});
