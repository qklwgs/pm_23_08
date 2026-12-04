var PERSON_FULL_NAME = 'Noel Taylor';

function setPersonName(elementId, fullName) {
  var nameElement = document.getElementById(elementId);
  if (nameElement) {
    nameElement.textContent = fullName;
  }
}

document.addEventListener('DOMContentLoaded', function () {
  setPersonName('personName', PERSON_FULL_NAME);
});
