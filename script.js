let button = document.querySelector("button");
let main = document.querySelector("main");
let btn = document.querySelector(".undo")
let arr = [];
let undo = [];

 let createText = ()=>{
    let msg = document.querySelector(".msg")
    if(!msg){
        let h4 = document.createElement("h4")
        h4.classList.add("msg")
        h4.innerText = "There is no last color"
        main.appendChild(h4) 
    }
}

button.addEventListener("click",()=>{
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    main.style.backgroundColor = `rgb(${r},${g},${b})`
    arr.push(`rgb(${r},${g},${b})`)
    console.log(arr)

       if (arr.length >= 2) {
        let msg = document.querySelector(".msg");
        if (msg) msg.remove();
    }
})
// btn.addEventListener("click",()=>{
//     if(arr.length>=2){
//         let lastIndex = arr.length-2
//         let lastColorValue =  arr[lastIndex];
//         main.style.backgroundColor = lastColorValue;
//         console.log(lastColorValue)

//         let msg = document.querySelector(".msg");
//         if (msg) msg.remove();
//     }else{
//         createText()    
//     }
// })

btn.addEventListener("click",()=>{
    if(arr.length>=2){
        let remove = arr.pop();
        undo.push(remove)
        let lastIndex = arr[arr.length-1];
        main.style.backgroundColor = lastIndex;
        
        console.log(arr)
        console.log(undo)

        let msg = document.querySelector(".msg");
        if (msg) msg.remove();
    }else{
        createText()    
    }
})
