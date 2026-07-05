const Object = {
  name: 'Object',
  type: 'class',
  status: 'active',

  getuserdetails: function () {

    //console.log(`${name}`) // this show error  becuse this is under function and it is not a global variable so it will not be accessible here.
    console.log(`${this.name}`)
  }
}

//+++++++++++++++++++++++this concept 

//this word used for refer current object and it is used to access the properties of the current object.

function user(name, age, status) {
  this.name = name //this is used to refer the current object and it is used to access the properties of the current object.
  this.age = age //when under dictory with function we used this to refer the current object and it is used to access the properties of the current object.
  this.status = status
}

const chai = new user('chai', 25, 'active') //this is used to create a new object and it is used to access the properties of the current object.
console.log(chai) //this is used to access the properties of the current object.
const chai2 = new user('chai2', 26, 'inactive') //there new keyword must be used used for create new object if you not used new word then print privous 
console.log(chai2) //this is used to access the properties of the current object.