/* Easy way to remember

Think of a locker:

Getter (get) → You open the locker and see what's inside (read data).
Setter (set) → You put something into the locker, but the locker checks whether it's allowed before storing it (write data with validation).

So:

Use a getter when you want to control how a value is read.
Use a setter when you want to control or validate how a value is changed.

This is why getters and setters are widely used in large JavaScript applications (such as React, Node.js, and other frameworks) to keep data safe, consistent, and easier to maintain. */


//++++++++++++++++++++++++++++++++++++++++EXAMPLE+++++++++++++++++++++++++++++++++++++++++++++++
/* Example: Bank Account Balance
class Bank {
    constructor(balance) {
        this.balance = balance;
    }
}

const user = new Bank(5000);

console.log(user.balance); // 5000
user.balance = -1000;

console.log(user.balance); // -1000 ❌ Wrong

Problem:
Anyone can change the balance to anything, even negative numbers.

Getter and Setter solve this problem by allowing us to control how the balance is accessed and modified. */


//++++++++++++++solution above problem by using getter and setter+++++++++++++++++++

// get and set are used to avoid direct access to the properties of an object. They allow you to define methods that are called when a property is accessed or modified, enabling you to add validation, transformation, or other logic.f
class Person {
    constructor(age) {
        this._age = age;
    }

    get age() {
        return this._age;
    }

    set age(value) {
        if (value < 0) {
            console.log("Age cannot be negative");
        } else {
            this._age = value;
        }
    }
}

const p1 = new Person(20);

p1.age = -5;

console.log(p1.age);


//++++++++++++++++++++++++++++++EXAMPLE+++++++++++++++++++++++++++++++++++++++++++++++

//another example of getter and setter is user class in which we used get and set for email and password property of user class

class User { // this type of pattern of set and     constructor(email, password){
        this.email = email;
this.password = password;
    }

    get email(){ // when we used get then compulsary to  used set also because get and set are used together for access the property of object
    return this._email.toUpperCase()
}
    set email(value){ // value must used 
    this._email = value
}

    get password(){
    return `${this._password}hitesh`
}

    set password(value){
    this._password = value
}


const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);