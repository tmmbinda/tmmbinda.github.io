(() => {
  const preview = document.querySelector('[data-career-preview]');
  const record = document.querySelector('[data-career-record]');
  if (!preview && !record) return;

  const { roles, projects } = portfolioExperience;
  const h = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[character]));

  const monthFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  function dateLabel(month) {
    const label = monthFormatter.format(new Date(month + '-01T00:00:00Z'));
    return '<time datetime="' + h(month) + '">' + h(label) + '</time>';
  }

  function period(role) {
    return role.dateLabel ? h(role.dateLabel) : dateLabel(role.start) + ' – ' + dateLabel(role.end);
  }

  function projectLink(id, className = '') {
    const project = projects[id];
    return '<a class="' + h(className) + '" href="' + h(project.url) + '">' + h(project.title) + '</a>';
  }

  if (preview) {
    const start = role => role.start ?? roles.find(entry => entry.id === role.parentRole).start;
    const newestFirst = [...roles].sort((first, second) =>
      start(second).localeCompare(start(first)) || Number(Boolean(first.parentRole)) - Number(Boolean(second.parentRole))
    );
    preview.innerHTML = '<ol class="career-preview">' + newestFirst.map(role =>
      '<li class="' + (role.parentRole ? 'career-overlap-preview' : '') + '"><details>' +
      '<summary><strong>' + h(role.title) + '</strong><span>' + h(role.employer) + '</span>' +
      '<span class="career-period">' + period(role) + '</span></summary>' +
      '<ul class="career-preview-bullets">' + role.categories.flatMap(category => category.bullets)
        .map(bullet => '<li>' + h(bullet.text) + '</li>').join('') +
      '</ul></details></li>'
    ).join('') + '</ol>';
  }

  function categoryMarkup(category) {
    return '<details class="career-category"><summary>' + h(category.title) + '</summary><ul>' +
      category.bullets.map(bullet =>
        '<li>' + h(bullet.text) +
        (bullet.project ? ' ' + projectLink(bullet.project, 'career-bullet-link') : '') +
        '</li>'
      ).join('') + '</ul></details>';
  }

  function roleMarkup(role) {
    const children = roles.filter(entry => entry.parentRole === role.id);
    const related = role.relatedProjects.length ?
      '<div class="career-related"><h3>Related Projects</h3><ul>' +
      role.relatedProjects.map(id => '<li>' + projectLink(id) + '</li>').join('') + '</ul></div>' : '';
    const overlap = role.parentRole ? '<span class="career-assignment">Concurrent assignment</span>' : '';

    return '<details id="' + h(role.id) + '" class="career-role' + (role.parentRole ? ' career-overlap' : '') + '">' +
      '<summary><span class="career-role-heading">' + overlap +
      '<strong>' + h(role.title) + '</strong><span class="career-period">' + h(role.employer) + ' · ' + period(role) + '</span>' +
      '<span class="career-specialization">' + h(role.specialization) + '</span>' +
      '<span class="career-summary">' + h(role.summary) + '</span></span></summary>' +
      '<div class="career-role-body"><ul class="tech-badges" aria-label="Technologies and practices">' +
      role.tags.map(tag => '<li>' + h(tag) + '</li>').join('') + '</ul>' +
      role.categories.map(categoryMarkup).join('') + related +
      '<a class="career-permalink" href="#' + h(role.id) + '">Link to this role</a>' +
      children.map(roleMarkup).join('') + '</div></details>';
  }

  if (!record) return;

  record.innerHTML = '<nav class="career-jump" aria-label="Jump to a role"><ul>' +
    roles.map(role => '<li><a href="#' + h(role.id) + '">' + h(role.title) + '</a></li>').join('') +
    '</ul></nav><div class="career-controls">' +
    '<button type="button" class="button" data-career-expand>Expand All Responsibilities</button>' +
    '<button type="button" class="button" data-career-collapse>Collapse All Responsibilities</button>' +
    '</div><ol class="career-timeline">' +
    roles.filter(role => !role.parentRole).map(role => '<li>' + roleMarkup(role) + '</li>').join('') + '</ol>';

  const expand = record.querySelector('[data-career-expand]');
  const collapse = record.querySelector('[data-career-collapse]');
  function setAll(open) {
    for (const panel of record.querySelectorAll('details')) panel.open = open;
  }

  expand.addEventListener('click', () => setAll(true));
  collapse.addEventListener('click', () => setAll(false));

  function openLinkedRole() {
    const role = roles.find(entry => location.hash === '#' + entry.id);
    if (!role) return;
    if (role.parentRole) document.getElementById(role.parentRole).open = true;
    const panel = document.getElementById(role.id);
    panel.open = true;
    requestAnimationFrame(() => panel.scrollIntoView({ block: 'start' }));
  }

  openLinkedRole();
  addEventListener('hashchange', openLinkedRole);
})();
