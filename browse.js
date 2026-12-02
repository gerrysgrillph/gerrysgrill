const form = document.getElementById('catalog-form');
const search = document.getElementById('catalog-search');
const filter = document.getElementById('catalog-filter');
const groups = [...document.querySelectorAll('.catalog-group')];
const results = document.getElementById('catalog-results');
const empty = document.getElementById('catalog-empty');
const requested = new URLSearchParams(location.search).get('area');
if ([...filter.options].some(option => option.value === requested)) filter.value = requested;

function filterCatalog() {
  const query = search.value.trim().toLocaleLowerCase();
  let count = 0;
  for (const group of groups) {
    const selected = filter.value === 'all' || filter.value === group.dataset.group || filter.value === group.dataset.area;
    let visible = 0;
    for (const item of group.querySelectorAll('.catalog-item')) {
      const text = `${group.dataset.label} ${item.textContent}`.toLocaleLowerCase();
      item.hidden = !selected || !text.includes(query);
      if (!item.hidden) visible++;
    }
    group.hidden = visible === 0;
    count += visible;
  }
  results.textContent = `Showing ${count} ${count === 1 ? results.dataset.singular : results.dataset.plural}`;
  empty.hidden = count > 0;
}
form.addEventListener('input', filterCatalog);
form.addEventListener('submit', event => event.preventDefault());
document.getElementById('catalog-clear').addEventListener('click', () => {
  search.value = '';
  filter.value = 'all';
  filterCatalog();
  search.focus();
});
filterCatalog();
