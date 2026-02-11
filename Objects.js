//Q What will be output

// let a={x:1}
// let b=a;
// b={x:2}
// console.log(a.x)
// console.log(b.x)         //mutation
                //OR
// let a={x:1}
// let b=a;
// b.x=5
// console.log(a.x)
// console.log(b.x)         //reassignment


//Q. Given an object and a string path, write a function to return the value at that path.


const obj = {
  a: {
    b: {
      c: {
        d: {
          e: "dhruv"
        }
      },
      f: "sharma"
    }
  }
}
const path = "a.b.c.d.e";

function solution(obj, path){
  const keys = path.split(".");
  let current = obj;

  for (let key of keys) {
    current = current[key];
    if (current === undefined) {
      return current;
    }
  }
  return current;
}

console.log(solution(obj, path)); 
