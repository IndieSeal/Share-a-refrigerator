const firebaseConfig = {
  apiKey: "AIzaSyADpTKpcxNMXiJk2h-bSVx95qyDJcEfc3Q",
  authDomain: "share-a-fridge.firebaseapp.com",
  databaseURL: "https://share-a-fridge-default-rtdb.firebaseio.com",
  projectId: "share-a-fridge",
  storageBucket: "share-a-fridge.firebasestorage.app",
  messagingSenderId: "89354169480",
  appId: "1:89354169480:web:514926c9c62d6ba0bf833d"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const fridge = document.getElementById("fridge");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("leaveButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift){
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", () => {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    fridge.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = giftCount + " things in the fridge!";
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", () => {
    placing = true;
    fridge.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing(){
    placing = false;
    fridge.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

fridge.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = fridge.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", () => {
    writeBox.close();
});

closeButton.addEventListener("click", () => {
    readBox.close();
});