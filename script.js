let button = document.querySelector("button");
let main = document.querySelector("main");
let undoBtn = document.querySelector(".undo");
let redoBtn = document.querySelector(".redo");

let history = [];
let redo = [];

// One generic message function
let showMessage = (text) => {
    let msg = document.querySelector(".msg");
    if (!msg) {
        let h4 = document.createElement("h4");
        h4.classList.add("msg");
        h4.innerText = text;
        main.appendChild(h4);
    }
};

// Remove message if exists
let removeMessage = () => {
    let msg = document.querySelector(".msg");
    if (msg) msg.remove();
};


// Generate new color
button.addEventListener("click", () => {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let newColor = `rgb(${r},${g},${b})`;
    main.style.backgroundColor = newColor;

    history.push(newColor);
    redo = []; // Clear redo because new action breaks redo chain

    removeMessage();
    console.log("History:", history);
});


// Undo action
undoBtn.addEventListener("click", () => {
    if (history.length >= 2) {
        let removedColor = history.pop();
        redo.push(removedColor);

        let currentColor = history[history.length - 1];
        main.style.backgroundColor = currentColor;

        removeMessage();
    } else {
        showMessage("There is no last color");
    }

    console.log("History:", history);
    console.log("Redo:", redo);
});


// Redo action
redoBtn.addEventListener("click", () => {
    if (redo.length > 0) {
        let restoredColor = redo.pop();
        history.push(restoredColor);

        main.style.backgroundColor = restoredColor;
        removeMessage();
    } else {
        showMessage("Nothing in redo");
    }

    console.log("History:", history);
    console.log("Redo:", redo);
});


