/* there we used math.pi for example of decrptiveproperty in which exaplain object have fixd proptery never change in build pproptery like math pi hai 3.4578478 value never change and never come round off 4 simlilar we fixed property by useding Object.getOwnPropertyDescriptor or .defineProperty
*/


const descripter = Object.getOwnPropertyDescriptor(Math, "PI") // this used for see detail of proptery

// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function () {
        console.log("chai nhi bni");
    }
}

console.log(Object.getOwnPropertyDescriptor(chai, "name")); //its print only property 

//---------------
Object.defineProperty(chai, 'name', {
    //writable: false,
    enumerable: true,

})

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

//-------------

for (let [key, value] of Object.entries(chai))// {Object.entries there used for enter and run code of chai
    if (typeof value !== 'function') { // there if used for not print  whole code od order chai: ,if not used then print code so i not want 

        console.log(`${key} : ${value}`);
    }

