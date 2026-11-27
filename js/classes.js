class Triangle{
    constructor(a,b,c){
    this.a =a
    this.b = b
    this.c = c
    }

    area(){
     let s =(this.a + this.b + this.c)/2
   let res = s(s-this.a)*(s-this.b)*(s-this.c)
   return math.sqrt(res)}
}
printdetails(){
   console.log('sides ${this.a},${this.b},${this.c}')

}
let t1 = new Triangle(3,4,5)
let t2 = new Triangle(13,14,15)
console.log(t1.area())
t1.printdetails()
//node js/classes.js
//inheritance in js
//overriding in js
