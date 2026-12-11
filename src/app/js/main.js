var PERSON_FULL_NAME = 'Noel Taylor';
var SKILLS_DATA = [
  { name: 'HTML5 / CSS3', level: 90 },
  { name: 'JavaScript', level: 80 },
  { name: 'Git / GitHub', level: 85 },
  { name: 'Bootstrap 5', level: 85 },
  { name: 'SASS / SCSS', level: 80 }
];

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

function renderSkills(containerId, skills) {
  var container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  skills.forEach(function (skill) {
    var li = document.createElement('li');
    li.className = 'skill';

    var title = document.createElement('span');
    title.textContent = skill.name;

    var progress = document.createElement('div');
    progress.className = 'progress';
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-label', skill.name);
    progress.setAttribute('aria-valuenow', String(skill.level));
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', '100');

    var progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.width = skill.level + '%';

    progress.appendChild(progressBar);
    li.appendChild(title);
    li.appendChild(progress);
    container.appendChild(li);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  setPersonName('personName', PERSON_FULL_NAME);
  initSectionToggles();
  renderSkills('skillslist', SKILLS_DATA);
});
