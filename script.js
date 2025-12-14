console.log('LEC_04');
//IN buid math object
// console.log(Math.random());
// console.log(Math.PI);
// console.log(Math.random());


// //STRING -- Primitive
// let lastName = "Navaneet";


// let firstName = new String('Love');

// //TEMPLATE LITERAL; 

// let message = 
// `Hello Love ${lastName},

// Thanks for the Opportunity 

// regards,
// Nav`;
//  console.log(message);

//  //Date 
//  let date  = new Date();
//  console.log(date);

//  let date02 = new Date('December 25 2001 07:15');
//  console.log(date02);

//  // indexing of month started from 0 to 11;

//  let date_03 = new Date (2001 ,11 , 25, 7);
//  date_03.setFullYear(2000);
//  console.log(date_03);

//  // ARRAYS - IN JS
//  let numbers = [5,2,5,6,4,6,9,8,21,2,3];
//  console.log(numbers);
//  //INSERTION -- END  BEGIN MIDDLE 
// numbers.push(92252);
// console.log(numbers);
// //starting
// numbers.unshift(1);
// console.log(numbers);
// //middele
// numbers.splice(3,0, 'a' ,'b' , 'c' ,'g');
// console.log(numbers);


// //SEARCHING 
// console.log(numbers);
// console.log(numbers.indexOf(1));

// //find and check a number exist or not
// // if(numbers.indexOf(4) != -1)
// //         console.log("present");


// //include function 
// console.log(numbers.include(4));

// numbers.indexOf(4,2);

//ARRAYs
// let courses = [
//     {no:1, namm:'Love'},
//     {no:2, naam: 'Nav'},
//     {no:3, naam: 'kom'},
//     {no:4, naam:  'Ans'}
// ];

// console.log(courses);
// //SEARCH
//  let course = courses.find(function(course){
//     return course.naam =='Nav';
// })

// console.log(course);

//arrow function
//let course = courses.find(course => course.naam === 'kilvish);

//EMPTYING IN ARRAY 
// let numbers =[1,2,3,4,5,6,45];
// let numbers2 = numbers;

//numbers= [];
//numbers.length=0;
// numbers.splice(0,numbers.length);

// console.log(numbers);
// console.log(numbers2);

//combining and Slicing Arrays
// let num = [11,22,333,444,555,666,7777,88888];

// let combined =numbers.concat(num);
// console.log(combined);

//slicing
// let marks = [10,20,30,40,50,60,70,80];
// //let sliced =marks.slice(2);
// let sliced =marks.slice();


//let sliced = marks.slice(2,5);
// console.log(sliced);

//Spread Operator
// let first = [1,2,12,3,4,5,6,8];
// let second =[8,9,6,7,3,8,2,8];

// let combined =[...first,'a',...second];
// console.log(combined);
// //copy
// let another = [...combined];
// console.log(another);

// //for in loop in arrays
// let arr = [10,12,14,15,16,18,19];

// for(let value of arr) {
//     console.log(value);
// }

// // //for each loop
// // arr.forEach(function(number){
//     console.log(number);
// })

//arr.forEach(number => console.log(number));


//JOining the arrays 
// let numbers = [10,50,40,80,90];
// const joined = numbers.join(',');

// console.log(joined);

// //splliting the message -- operate on strings 
// let message = 'This is my first message';
// let parts = message.split(' ');
// console.log(parts);



// //Sorting Arrays 
// let num = [50,80,60,70,1,0,10,30,5,4,];
// num.sort();

// console.log(num);
// num.reverse();
// console.log(num);

//Filtering Arrays
// let number = [1,2,-8,-9];

// let filtred = number.filter(value =>  value >= 0 );
// console.log(filtred);

// let number = [7,8,9,10];

// let items = number.map(function(value){
//     return 'student_no' + value;

// })

// console.log(items);



// let numbers = [1,2,-6,-9];
// let filtred = numbers.filter(value => value >= 0);

// let items = filtred.map(num => {value:num});

// console.log(items);

//Channing
let numbers = [1,2,-6,-5];

let items = numbers
                .filter(value => value >= 0)
                .map(num => {value: num});
console.log(items);

