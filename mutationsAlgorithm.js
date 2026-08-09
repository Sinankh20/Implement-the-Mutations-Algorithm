function mutation(arr){
  let first= arr[0].toLowerCase().split("")
  console.log(first)
  let second= arr[1].toLowerCase().split("")
  console.log(second)
  let status= false
  for (let letter of second){
    if (first.includes(letter)){
      status= true
    } else {
      return false
    }
  }
  return status
}