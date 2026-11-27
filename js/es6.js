//node
//let colors: string[] =["red","green","blue"]
//// let r = colors[0]
//let[r:string, , b:string] =colors
//
//console.log(r,b)
// node js/es6.js -- to run js
//rest operator
import subtract{area_triangle,divide as division,multiply} from "./hesabu.js";
function sum(...nums){
   let total:number =0
   for(let n of nums)
   {
        total += n
   }
console.log(total)


}
//reduce js
sum(nums:8,9,10)
sum(nums:10,10,10,10)
let score1:number[]=[44,56,89]
let score2:number[]=[33,89]
let merged:number[] =[81, ...score1, ...score2, 76]
console.log(merged)
let patient:{age:number,name:string}= {name:"Hilda",age:22}
let updatepatient:{...}={...patient,gender:"F",outpatient:true,age:22}

console.log(updatedpatient)
//modules ==files


let area = area_triangle (10,20,30)
let div = division(22,56)
let mult = multiply(33,46)
console.log(area,div,mult)

subtract(10,5)






