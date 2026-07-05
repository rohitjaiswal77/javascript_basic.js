const ColourCode = function () {
    let color = '#';
    let hex = '0123456789ABCDEF';

    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
        //hex[position] there math used for index poostion in hex in loop
    }

    return color; //every loop need return
};

let Blink //there blink used for global level give Value

const startChange = function () {
    Blink = setInterval(function () {
        document.body.style.backgroundColor = ColourCode();
    }, 1000); // changes every 1 second
};

const Stop = function () {
    clearInterval(Blink)
}

document.querySelector('#start').addEventListener('click', startChange);

document.querySelector('#stop').addEventListener('click', Stop)