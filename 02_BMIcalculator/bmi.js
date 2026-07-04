const form = document.querySelector('form')
// this usecase will give you empty ,after click submit then start calucalte so i want
// const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function (e) { //submit button
  e.preventDefault(); //this used for not go toward server ,we want calculated on server 

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (height === '' || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give a valid height ${height}`;
  } else if (weight === '' || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height)) * 1000); // 10000)).toFixed(2);
    //show the result
    results.innerHTML = `<span>${bmi}</span>`;

    if (bmi <= 18) { results.innerHTML = `<span>${bmi}underweight</span>`; }
    else if (bmi > 18 && bmi <= 24) { //else ke sath must used if
      results.innerHTML = `<span>${bmi} Normal</span>`;
    }
    else { //last mai only used else (not if)
      results.innerHTML = `<span>${bmi} Overweight</span>`; // there we not used console.log for peirnt , we want on screen show thats why we used html <spam> (by using innerHTML)
    }




  }
});

