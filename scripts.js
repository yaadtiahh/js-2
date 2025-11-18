function get_green_circle () {
  if (green_circle.style.backgroundColor == 'green') {
    green_circle.style.backgroundColor = '';
    red_circle.style.backgroundColor = 'gray';
    result.innerHTML = ''
  }
  else {
    green_circle.style.backgroundColor = 'green';
    red_circle.style.backgroundColor = 'gray';
    result.innerHTML = 'Можно идти'
  }
}

function get_red_circle () {
  if (red_circle.style.backgroundColor == 'red') {
    red_circle.style.backgroundColor = '';
    green_circle.style.backgroundColor = 'gray';
    result.innerHTML = '' 
  }
  else {
    red_circle.style.backgroundColor = 'red';
    green_circle.style.backgroundColor = 'gray';
    result.innerHTML = 'Идти нельзя'
  }
}

let green_circle = document.getElementById('green');
let red_circle = document.getElementById('red');
let result = document.getElementById('result');