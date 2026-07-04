const time = document.querySelector('#clock')

setInterval(function () { // set interval used for print everysecond 
  let date = new Date(); //there Date used for Tue Jul 01 2026 14:40:12 GMT+0530 but we want simple form then we used date.toLocaleTimeString()
  time.innerHTML = date.toLocaleTimeString(); //its used to 2:30:15 PM get in simple form
}, 1000)