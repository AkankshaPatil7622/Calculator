let arr = [5, 5, 5, 5, 5];
let minSum = 0;
let maxSum = 0;
let sum = 0;
function miniMaxSum(arr) {
  // Write your code here
  let min = arr[0];
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    } else {
      min = arr[0];
    }
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    } else {
      max = arr[i];
    }
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] != min) {
      maxSum += arr[i];
    }
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] != max) {
      minSum += arr[i];
    }
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr.length != i) {
      arr.foreach((e)=>{
        sum+=e;
         console.log(`${sum} ${sum}`);
      })
    }
  }

  console.log(`${minSum} ${maxSum}`);
}

miniMaxSum(arr);
