var PERSON_FULL_NAME = 'Noel Taylor';

function setPersonName(elementId, fullName) {
  var nameElement = document.getElementById(elementId);
  if (nameElement) {
    nameElement.textContent = fullName;
  }
}

function initSectionToggles() {
  var arrows = document.querySelectorAll('.section-arrow');

  arrows.forEach(function (arrow) {
    arrow.addEventListener('click', function () {
      var block = arrow.closest('.block');
      if (!block) return;

      var content = block.querySelector('.block-content');
      if (content) {
        content.classList.toggle('is-hidden');
      }

      arrow.classList.toggle('is-rotated');
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  setPersonName('personName', PERSON_FULL_NAME);
  initSectionToggles();
});
