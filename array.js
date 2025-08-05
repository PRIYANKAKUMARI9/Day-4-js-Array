// // // //array is collation of multiple values like:-Boolean,number String.etc
// // // //array is mutable


// // // let arr=["name","priyanka","sharma",23]
// // // for(let i=0; i<arr.length; i++){//always less than,,,, i<arr.length; //always start with 0
// // //     console.log(arr[i]);
    
// // // }


// // // //for of loop//array or string ke liye use hota hai

// // // let arr2=["hello","hay","bye"]
// // // for(let word of arr2){
// // //     console.log(word.toUpperCase());
    
// // // }

// // // //studant avrage marks 

// // // let student=[85,97,44,37,76,60]
// // // let allsum=0;

// // // for(let i=0; i<student.length; i++){
// // //     allsum=allsum+student[i]
    
// // // }
// // // let avg=allsum/student.length;
// // // console.log("studant avrag marks=",avg);


// // // //discount offer practice

// // let price=[290,444,908,678,900];
// // let count=0;
// // let dis=10;


// // for(let i=0; i<price.length; i++){
// //     count=count+price[i]
// // }

// // discountAmout=(count * dis)/100;
// // finaldiscount=count-discountAmout

// // console.log(`your amount ${count} but get 10% discout than final price = ${finaldiscount}`);

// //there main three methods
// //push() -- last me add kra sakte some values
// //pop() -- last ke value delete kra skte hai
// //toString() -- array ko string me convert kr skte hai

// let arr=["priyanka", 23]
// console.log(arr);
// arr.push("vivek","pinki")
// console.log(arr);


// //pop() use for delete last index

// let arr2=[2,33,44,99];
// console.log(arr2);

// arr2.pop();
// console.log(arr2);


// //toString() covert array to string

// let arr3=["name","priyanka","vivek"]
// console.log(arr3);

// console.log(arr3.toString());


// //solve 
// let nam=["bloomberg","microsoft","google","uber"]
// console.log(nam.slice(1));//remove first company

let nam2=["bloomberg","microsoft","google","uber"]
console.log(nam2);// remove urbar add urban
nam2.splice(3,1,"urban")//start at index 3, remove 1 item, add "urban"
console.log(nam2);


//add last amazon

nam2.push("amazon");
console.log(nam2);








