// let uname : string = "Vishesh";
// let age : number = 25;
// let isStudent : boolean = false;

// console.log(uname);
// console.log(age);
// console.log(isStudent);

// function add(a: number, b: number): number {
//     return a+b;
// }

// console.log(add(10,8));

// Function without any return type
// function greet(a : string): void{
//     console.log("Hello " + a);
// }

// greet("Vishesh");

// Arrow Funvtion

// const mul = (x: number, y:number): number =>{
//     return x*y;
// }
// console.log(mul(5,6));

//Array In typescript

// let num: number[] = [1,2,3,4];
// console.log(num);

// Generic Array

// let num: Array<string> = ["Aditya","Vishesh"];
// console.log(num[0]);

//Object in TypeScript
// const person:{fname: string,lname : string, age:number}  = {
//     fname : "Vishesh",
//     lname : "Mishra",
//     age : 25
// }

// console.log(person.lname);

//Type in TypeScript

// type User = {
//     name: string;
//     age : number;
// };
// let user1: User = {
//     name: "Vishesh",
//     age : 25
// };
// let user2: User = {
//     name : "Aditya",
//     age : 28
// };
// console.log(user1.name+ " " + user2.name);

// Interface in TypeScript

interface User {
    name: string;
    age : number;
}
let user1: User = {
    name: "Vishesh",
    age : 25
};
let user2: User = {
    name : "Aditya",
    age : 28
};
console.log(user1.name+ " " + user2.age);