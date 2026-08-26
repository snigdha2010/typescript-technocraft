// example 1 
/* 
    Uses JavaScript's invisible default constructor constructor() {}.
    Encapsulates fixed behavior / logic (console.log(...)).
    No unique data. new Student() takes no parameters.
    Every Student is identical; every Developer is identical.
*/
class Person {
    getSleep(){
        console.log('I am a Normal happy person')
    }
}

class Student extends Person {
    getSleep(){
        console.log('I am a student . I sleep 7 Hours')
    }
}

class NextLevelDeveloper extends Person {
    getSleep() {
        console.log( 'I am a Next Level Developer. I sleep 6 hours')
    }
}

const getSleepingHours = (param: Person) =>{
    param.getSleep()
}

const person1 = new Person()
const person2 = new Student ()
const person3 = new NextLevelDeveloper ()

getSleepingHours(person3)


// exaple 2 
/*
    Uses an explicit parameterized constructor to assign values to properties.
    Encapsulates dynamic data + calculations based on that data.
    Unique data per instance. Each Circle can have a different radius; each Rectangle can have different dimensions.
    new Circle(10) requires inputs to set up the object.
*/

class Shape {
    getArea (): number{
        return 0;
    }
}
class Circle extends Shape {
    radius: number;

    constructor(radius: number){
        super();
        this.radius = radius;
    }
    getArea(): number {
        return Math.PI*this.radius *this.radius;
    }
}

class Rectangle extends Shape {
    // area = height * width 

    height: number ;
    width: number;

    constructor (height: number, width: number){
        super();
        this.height = height;
        this.width = width;
    }
    getArea(): number {
        return this.height * this.width;
    }
}
const getArea = (param: Shape) =>{
    console.log(param.getArea());
}

const shape1 = new Shape ();
const shape2 = new Circle(10);
const shape3 = new Rectangle (10,20);

getArea(shape3);
getArea(shape2);
