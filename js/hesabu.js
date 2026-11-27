export function area_triangle(a,b,c){
   let s =(a+b+c)/2
   let res = s(s-a)*(s-b)*(s-c)
   return math.sqrt(res)
}
export function divide(a,b){
  return a/b

}

export const multiply = (a,b)=>a*b

function subtract(a,b){
  return a -b
}
//TODO use debug tool
