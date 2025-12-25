ARRAYS
                            
                   Q1.REVERSE AN ARRAY.


function reverseArr(arr){
    
    let left = 0;
    let right = arr.length-1;
    
    while(right > left){
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left ++ 
        right -- 
    }
    
    return arr;
    
}

console.log(reverseArr([1, 2, 3, 4, 5]))


                            Q2.MOVE ZEROES IN THE END.
                 

function moveZeroes(arr){
  let index = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[index] = arr[i];
      index++;
    }
  }

  while (index < arr.length) {
    arr[index] = 0;
    index++;
  }

  return arr;
}


function moveZerosToLeft(arr) {
  let index = arr.length - 1;

  // Step 1: Move non-zero elements to the right
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] !== 0) {
      arr[index] = arr[i];
      index--;
    }
  }

  // Step 2: Fill remaining positions with zero
  while (index >= 0) {
    arr[index] = 0;
    index--;
  }

  return arr;
}

console.log(moveZerosToLeft([0, 1, 0, 3, 12]));




Q3.Find the Largest and Smallest Element in an Array.




function findMinMax(arr){
    
    let min = arr[0];
    let max = arr[0];
    
    for(let i = 1; i < arr.length; i++){
        if(min > arr[i]){
            min = arr[i];
            
        }if(arr[i] > max){
            
            max = arr[i];
            
        }
    }
    
    return {max,min}
    
}
console.log(findMinMax([2,3,4,5,6,7,8,9,10]))


Q.FLAT ARRAY;




// input arr [1,[2],3,[4,5,6],7,8,9]
// output arr [1,2,3,4,5,6,7,8,9]


function flatArr(arr){
    
    for(let i = 0; i < arr.length; i++){
if(typeof arr[i] == "object"){

flatArr(arr[i]);

}else{
    
    console.log(arr[i],arr)
    }
    }
    }
    console.log(flatArr([1,[2],3,[4,[5,6]],7,8,9]))

Q.find max consecutive Array.


function consNums(arr){
    let count = 1;
    let max = 0;
    
    for(let i = 0; i < arr.length; i++){
        if(arr[i] + 1 == arr[i+1]){
            count ++;
            if(count > max){
            max = count;  
                
            }
            
            }else{
            count = 1;
            
        }
        
    }
    return {max,count}
    
}
console.log(consNums([1,2,3,4,5,4,6,8,9,10,11,12]));





