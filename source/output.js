/*let userFirstNumber= Number(prompt("enter the first number:"))
let userSecondNumber= Number(prompt("enter the second number:"))

if(userFirstNumber%2===0){
    while(userFirstNumber<userSecondNumber){
        console.log(userFirstNumber)
        userFirstNumber+=2
    }
}else{
    userFirstNumber++
    while(userFirstNumber<userSecondNumber){
        console.log(userFirstNumber)
        userFirstNumber+=2
}
} */



/*let userNumber=0
let sum=0
let counter=0

while(userNumber != -1){
    sum+=userNumber
    userNumber=Number(prompt("enter your number :"))
    if(userNumber != -1){
        counter++
    }
}
console.log(sum)
console.log(counter)
console.log("maingin :",sum/counter)*/




// \\\\\\\\\\\\\\\\\\\\\58\\\\\\\\\\\\\\\\\\\\\\\\\\\\
/*let userFirstNumber=Number(prompt("enter the first number"))
let userSecondNumber=Number(prompt("enter the second number"))
let i =0
let sum =1

for(i=0;i<userSecondNumber;i++){
    sum*=userFirstNumber
}
console.log(sum)*/



// \\\\\\\\\\\\\\\\\\\\\\\\61\\\\\\\\\\\\\\\\\\\\\\\\\\
/*const array=[]
let FirstNumber=0
sum=0

while(FirstNumber !=- 1){
    FirstNumber = Number(prompt("enter your number:"))
    if(FirstNumber != -1){
        array.push(FirstNumber)
    }
}
console.log(array)
for(i=0;i<array.length;i++){
    sum+=array[i]
}
console.log(sum)
console.log(sum/array.length)*/



// \\\\\\\\\\\\\\\\\\\\\\\\\\\68\\\\\\\\\\\\\\\\\\\\\\\\\
/*let allProducts=[
    {id:1, name:"laptop", price:170},
    {id:2, name:"pen", price:70},
    {id:3, name:"pencil", price:60},
    {id:4, name:"book", price:100},
    {id:5, name:"phone", price:150},
    {id:6, name:"eraser", price:50}
]

let userBasket=[
    {id:1, name:"pen", price:70},
    {id:2, name:"pencil", price:60},
]

let userProduct=prompt("enter the product you desire to order")

var requestProduct;

let isInShop=allProducts.some(function(Product){
    if(Product.name===userProduct){
        requestProduct=Product
        return true;
    }
})

if(isInShop===true){
    let newProduct={
        id:3, 
        name: requestProduct.name,
        price: requestProduct.price
    }

userBasket.push(newProduct)


let sum =0
userBasket.forEach(function(product){
    sum=sum+product.price
})

console.log(userBasket)
alert("total price is: "+sum)
}else{
    console.log("not available")
}
*/


// \\\\\\\\\\\\\\\\\\\\\\73\\\\\\\\\\\\\\\\\\\\\\\\\\\\

// let allProducts=[
//     {id:1, name:"laptop", price:170},
//     {id:2, name:"pen", price:70},
//     {id:3, name:"pencil", price:60},
//     {id:4, name:"book", price:100},
//     {id:5, name:"phone", price:150},
//     {id:6, name:"eraser", price:50},
//     {id:7, name:"water", price:50},
//     {id:8, name:"milk", price:50},
// ];

// let userBasket=[
//     {id:1, name:"pen", price:70},
//     {id:2, name:"pencil", price:60},
// ];

// var userRequest= prompt("1. add product \n 2. remove product");

// if(userRequest==="1"){
//     var userProductName= prompt("enter your product");
//     var productData;

//     var isInShop= allProducts.some(function(product){
//         if(product.name===userProductName){
//             productData===product;
//             return true;
//         }
//     });
//     if(isInShop===true){
//         var newProduct={
//             id: 3,
//             name: productData.name,
//             price: productData.price,
//         };
//         userBasket.push(newProduct);
//         console.log("userbasket:",userBasket);
//     }else{
//         alert("this product is not available in basket");
//     }
// }else if(userRequest==="2"){
//     // alert("remove")
//     var userProductName=prompt("enter your product")
//     var findIndex=userBasket.findIndex(function(product){
//         return product.name===userProductName
//     })

//     userBasket.splice(findIndex,1)
//     console.log("basket:",userBasket)

// }else{
//     alert("choose between 1 or 2")
// }
// 8888888888888888888888888888888888888888888888888888888888888888

// \\\\\\\\\\\\\\\\\\\\\\\\\\\78\\\\\\\\\\\\\\\\\\\\\\

// const word= prompt("enter your word")

// let charactersArray= word.split("")
// let reversedCharacters=charactersArray.reverse()
// let reversWord=reversedCharacters.join("")

// if(word===reversWord){
//     alert("your word is reversable")
// }else{
//     alert("your word is not reversable")
// }
// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

// \\\\\\\\\\\\\\\\\\\\\\80\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
// let toDoArrays=[
//     {id:1, title:"learn js", isDoing: false},
//     {id:2, title:"learn vue js", isDoing: true},
//     {id:3, title:"learn react", isDoing: false},
//     {id:4, title:"design", isDoing: false},
// ]


// let userMenu=prompt("choose one of them: \n 1. add todo \n 2. remove todo \n 3. do todo")


// if(userMenu==="1"){
//     let newToDoName=prompt("enter the new to do","")
//     var newToDoObject={
//         id:toDoArrays.length+1,
//         title:newToDoName,
//         isDoing:false,
//     }
//     toDoArrays.push(newToDoObject)
//     console.log("todo array:", toDoArrays)



// }else if(userMenu==="2"){
//     let removeToDOName=prompt("enter the removable todo","")
//     var removableIndexToDo=toDoArrays.findIndex(function(todo){
//         return todo.title===removeToDOName
//     })
//     toDoArrays.splice(removableIndexToDo,1)
//     console.log("todo array:", toDoArrays)



// }else if(userMenu="3"){
//    let editableTodoName= prompt("enter the editable todo name","")
//     toDoArrays.forEach(function(todo){
//         if(todo.title===editableTodoName){
//             todo.isDoing=true
//         }
//     })
//     console.log("todo array:", toDoArrays)



// }else{
//     alert("the data you entered is not valid")
// }
// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

// \\\\\\\\\\\\\\\\\81\\\\\\\\\\\\\\\\\\\\\\\\\

// var tasksArray={
//     ali:["html","css","js"],
//     amin:["react","vue","angular"],
//     mohammad:["ceo","link building"]
// }

// let newTaskName=prompt("enter the new task")
// let employeeName=prompt("enter the employee name")

// let employeeTask=tasksArray[employeeName]
// employeeTask.push(newTaskName)

// console.log(tasksArray)

// ################################################################

// \\\\\\\\\\\\\\\\\\\\\84\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
// var allQuestions=[
//     {id:1, title:"2*2",answer:"4"},
//     {id:1, title:"2-4",answer:"-2"},
//     {id:1, title:"6+5",answer:"11"},
//     {id:1, title:"2**2",answer:"4"},
//     {id:1, title:"77+10",answer:"87"},
// ]

// var score=0
// var mainAnswer=""
// allQuestions.forEach(function(question){
//     mainAnswer=prompt(question.title+"?")

//     if(mainAnswer===question.answer){
//         score++
//     }
// })

// alert("final score:"+score)

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

// |||||||||||||||||||| 93 ||||||||||||||||||||||||
// let minute=prompt("enter the minute")
// let second=prompt("enter the second")

// let timer=setInterval(function(){

//     if(second===-1){
//         minute--
//         second=59
//     }

//     if(minute===0 && second===0){
//         clearInterval(timer)
//     }

//     console.log("timer:"+minute+":"+second)
//     second--
// },1000)

// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

// $$$$$$$$$$$ sathe motevaset $$$$$$$$$$$$$$

// %%%%%%%%%% 6 %%%%%%%%%%%%

// let tagName=prompt("enter the tag name")
// let newTag= document.createElement('div')
// newTag.innerHTML=tagName
// newTag.setAttribute('id','username')
// console.log(newTag)
// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

// 7
// let ulElem=document.querySelector("ul")

// let newTag=document.createElement("li")
// newTag.innerHTML="products"

// // ulElem.append(newTag)
// // another way to append to js
// ulElem.appendChild(newTag)
// console.log(ulElem)
// &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&

// ^^^^^^^^^^^^^^^ 9 ^^^^^^^^^^^^^^^^^^
// let bulbImg=document.getElementById("bulb")
// let button=document.getElementById("btn")

// let bulbFlag=false

// function turnOnOrOf(){
//     if(bulbFlag){
//         bulbImg.setAttribute("src","../img/bulboff.gif")
//         bulbFlag=false
//         button.innerHTML="turn on"
//     }else{
//         bulbImg.setAttribute("src","../img/bulbon.gif")
//         bulbFlag=true
//         button.innerHTML="turn of"
//     }

// }
// \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

// |||||||||||||| 18 |||||||||||||||

/*let colorArray=["red","blue","yellow","black","pink"]
let randomColorIndex
setInterval(function(){
    randomColorIndex=Math.floor(Math.random()*colorArray.length)
    document.body.style.backgroundColor=colorArray[randomColorIndex]
},2000)*/

// @@@@@@@@ second way @@@@@@@@@

let redValue, greenValue, blueValue

setInterval(function(){
    redValue=Math.floor(Math.random()*255)
    greenValue=Math.floor(Math.random()*255)
    blueValue=Math.floor(Math.random()*255)
    document.body.style.backgroundColor='rgb('+redValue+','+greenValue+','+blueValue+')'
},2000)