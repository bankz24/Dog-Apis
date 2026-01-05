
//https://dog.ceo/api/breeds/image/random
// .then - promises 
// asynchronous programming

const dogImageDiv = document.getElementById('dogImage')
const dogbutton = document.getElementById('dogButton')

console.log('run 1st')



//stuff you have to wait for
const getNewDog =() => {
fetch('https://dog.ceo/api/breeds/image/random')
 .then(response => response.json())
 .then(json =>{
    dogImageDiv.innerHTML = `<img src= '${json.message}'
     height =300 , width = 300/>` 
 })} 

 dogbutton.onclick =() => getNewDog()
 console.log('run 3rd') 