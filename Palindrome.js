

function isPalindrome(str) {
  // Step 1: Normalize the input
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  // Step 2: Two-pointer approach
  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[rigaht]) {
      return false; 
    }
    left++;
    right--;
  }

  return true; 
}
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("RaceCar!")); // true
console.log(isPalindrome("Was it a car or a cat I saw?")); // true
