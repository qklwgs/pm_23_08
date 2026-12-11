// var PERSON_FULL_NAME = 'Noel Taylor';
// var SKILLS_DATA = [
//   { name: 'HTML5 / CSS3', level: 90 },
//   { name: 'JavaScript', level: 80 },
//   { name: 'Git / GitHub', level: 85 },
//   { name: 'Bootstrap 5', level: 85 },
//   { name: 'SASS / SCSS', level: 80 }
// ];

function setPersonName(elementId, fullName) {
  const nameElement = document.getElementById(elementId);
  if (nameElement) {
    nameElement.textContent = fullName;
  }
}

function initSectionToggles() {
  const arrows = document.querySelectorAll('.section-arrow');

  arrows.forEach(function (arrow) {
    arrow.addEventListener('click', function () {
      const block = arrow.closest('.block');
      if (!block) return;

      const content = block.querySelector('.block-content');
      if (content) {
        content.classList.toggle('is-hidden');
      }

      arrow.classList.toggle('is-rotated');
    });
  });
}

function renderSkills(containerId, skills) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  skills.forEach(function (skill) {
    const li = document.createElement('li');
    li.className = 'skill';

    const title = document.createElement('span');
    title.textContent = skill.name;

    const progress = document.createElement('div');
    progress.className = 'progress';
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-label', skill.name);
    progress.setAttribute('aria-valuenow', String(skill.level));
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', '100');

    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.width = skill.level + '%';

    progress.appendChild(progressBar);
    li.appendChild(title);
    li.appendChild(progress);
    container.appendChild(li);
  });
}

function showErrorMessage(message) {
  var existingAlert = document.getElementById('ajaxErrorAlert');
  if (existingAlert) {
    existingAlert.textContent = message;
    return;
  }

  var alertBox = document.createElement('div');
  alertBox.id = 'ajaxErrorAlert';
  alertBox.className = 'alert alert-danger m-3';
  alertBox.setAttribute('role', 'alert');
  alertBox.textContent = message;

  document.body.insertBefore(alertBox, document.body.firstChild);
}

function loadData(url, onSuccess) {
  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Error HTTP: ' + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      if (typeof onSuccess === 'function') {
        onSuccess(data);
      }
    })
    .catch(function (error) {
      console.error('Error while loading JSON:', error);
      showErrorMessage('The page data could not be loaded. Check the file data.json.');
    });
}

document.addEventListener('DOMContentLoaded', function () {
  initSectionToggles();

  loadData('data.json', function (data) {
    if (data && data.person) {
      var fullName = data.person.firstName + ' ' + data.person.lastName;
      setPersonName('personName', fullName);
    }

    if (data && Array.isArray(data.skills)) {
      renderSkills('skillslist', data.skills);
    }
  });
});
