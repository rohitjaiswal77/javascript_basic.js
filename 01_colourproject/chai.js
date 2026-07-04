const buttons = document.querySelectorAll('.button')  // .buttoon there . dot used for class and # used for id
//selected all buttons
const bodys = document.querySelector('body')

buttons.forEach(function (button) {
    console.log(button)

    button.addEventListener('click', function (upon) {
        console.log(upon);
        console.log(upon.target);

        if (upon.target.id === 'grey') {
            bodys.style.backgroundColor = upon.target.id;
        }
        if (upon.target.id === 'white') {
            bodys.style.backgroundColor = upon.target.id;
        }
        if (upon.target.id === 'blue') {
            bodys.style.backgroundColor = upon.target.id;
        }
        if (upon.target.id === 'yellow') {
            bodys.style.backgroundColor = upon.target.id;
        }


    });
});
