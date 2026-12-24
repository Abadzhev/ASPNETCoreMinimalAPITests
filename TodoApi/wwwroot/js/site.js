const todoDataUri = '/todoitems';
let entries = [];

function getItems() {
  fetch(todoDataUri)
    .then(response => response.json())
    .then(data => _displayItems(data))
    .catch(error => console.error('Unable to get items.', error));
}

function _displayCount(itemCount) {
  const name = (itemCount === 1) ? 'item' : 'items';

  document.getElementById('counter').innerText = `${itemCount} ${name}`;
}

function _displayItems(data) {
  const list = document.getElementById('todos');
  list.innerHTML = '';

  _displayCount(data.length);


  data.forEach(item => {
    let listItem = document.createElement("li");
    listItem.innerText = `${item.id} / ${item.name} / ${item.isComplete}`;
    list.appendChild(listItem);
  });
}
