const insert = document.getElementById('insert');

window.addEventListener('keydown', (e) => {
  insert.innerHTML = `
    <div class='color'>
    <table>
    <tr>
      <th>Key</th>
      <th>Keycode</th> 
      <th>Code</th>
    </tr>
    <tr>
      <td>${e.key === ' ' ? 'Space' : e.key}</td>
      <td>${e.keyCode}</td>  //thereis keycode is inbuild function in js which is used to get the keycode of the key pressed
      <td>${e.code}</td>  !--there is code is inbuild function in js which is used to get the code of the key pressed
    </tr>
    
  </table>
    </div>
  `;
});