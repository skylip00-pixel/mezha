const plot = document.getElementById('plot');
const selectedPlot = new URLSearchParams(location.search).get('plot');
if (selectedPlot)
{
  plot.value = selectedPlot;
  if (plot.selectedIndex < 0) plot.selectedIndex = 0;
}

const form = document.getElementById('visit-form');
const visitor = document.getElementById('visitor');
const phone = document.getElementById('phone');
const statusText = document.getElementById('form-status');

form.oninput = function ()
{
  visitor.setCustomValidity('');
  phone.setCustomValidity('');
  statusText.textContent = '';
};

form.onsubmit = function (event)
{
  event.preventDefault();
  const number = phone.value.replace(/[\s()-]/g, '');

  if (!visitor.value.trim())
  {
    visitor.setCustomValidity('Введите ваше имя.');
  }
  if (!/^(\+7|7|8)?\d{10}$/.test(number))
  {
    phone.setCustomValidity('Введите номер из 10 цифр или 11 цифр с 7 или 8 в начале.');
  }
  if (form.reportValidity())
  {
    statusText.textContent = 'Данные заполнены верно. В учебной версии заявка не отправляется.';
  }
};
