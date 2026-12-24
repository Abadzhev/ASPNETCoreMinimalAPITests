const forecastDataUri = '/weatherforecast';
let entries = [];

function getItems() {
  fetch(forecastDataUri)
    .then(response => response.json())
    .then(data => _displayItems(data))
    .catch(error => console.error('Unable to get items.', error));
}

function _displayCount(itemCount) {
  const name = (itemCount === 1) ? 'forecast' : 'forecasts';

  document.getElementById('counter').innerText = `${itemCount} ${name}`;
}

function _displayItems(data) {
  const list = document.getElementById('forecasts');
  list.innerHTML = '';

  _displayCount(data.length);


  data.forEach(item => {
    let listItem = document.createElement("li");
    listItem.innerText = `${item.date} ${item.temperatureC} ${item.summary}`;
    list.appendChild(listItem);
  });
}
