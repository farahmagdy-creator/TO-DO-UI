let userNameInput = document.getElementById("userNameInput");
let userContentInput = document.getElementById("userContentInput");
let homeContent = document.getElementById("homeContent");
let alertError = document.getElementById("alertError");
let searchInput = document.getElementById("searchInput");
 
searchInput.value;
 
let allItems = [];


if (localStorage.getItem("todo") != null) {
    allItems = JSON.parse(localStorage.getItem("todo"));
    displayItem();
}

function addItem() {
    if(userNameInput.value == "" || userContentInput.value == ""  ){
        alertError.style.display = "block";
    } else{
        alertError.style.display = "none";
         let item = {
        name: userNameInput.value,
        content: userContentInput.value,
    };
 
    allItems.push(item);
    localStorage.setItem("todo", JSON.stringify(allItems));
    // console.log(allItems);
    displayItem();
    clearItem();
    }  
 
}
 
function displayItem() {
    let cartona = ''
 
    allItems.forEach((ele, index) => {
        cartona +=  `<div
        class="home-item mb-2 rounded-pill text-dark mx-auto w-50 bg-danger d-flex justify-content-between align-items-center">
        <p id="itemAddBy" class="m-0 p-0">Name:${ele.name}</p>
        <p id="itemContent" class="m-0 p-0">Content:${ele.content}</p>
        <i class="fa-sharp fa-solid fa-trash" onclick="deleteItem(${index})"></i>
      </div>`
    })
 
    homeContent.innerHTML = cartona
}
 
function searchTyping(){
    searchItem(searchInput.value);
}
 
 
function searchItem(searchValue) {
    let cartona = "";
    allItems.forEach((ele, index) => {
        if (ele.name.toLowerCase().includes(searchValue.toLowerCase())) {
            cartona += `<div
            class="home-item mb-2 rounded-pill text-dark mx-auto w-50 bg-danger d-flex justify-content-between align-items-center">
            <p id="itemAddBy" class="m-0 p-0">Name:${ele.name.toLowerCase().replace(
                searchValue.toLowerCase(),
                `<span class="text-white fw-bold">${searchInput.value}</span>`
              )}
            </p>
            <p id="itemContent" class="m-0 p-0">Content:${ele.content}</p>
            <i class="fa-sharp fa-solid fa-trash" onclick="deleteItem(${index})"></i>
          </div>`;
        }
    });
 
    homeContent.innerHTML = cartona;
}
 
 
 
 
 
function clearItem(){
    userNameInput.value = "";
    userContentInput.value = "";
}
 
function deleteItem(indx) {
    allItems.splice(indx, 1);
    displayItem();
    localStorage.setItem("todo", JSON.stringify(allItems));
}