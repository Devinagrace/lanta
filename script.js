



// // let age =18;
//     if (age < 0) {
//         console.log ("Invalid age");
//      } else if (age >= 18) {
//         console.log ("You can vote");
//      } else {
//         console.log ("You cannot vote");
//      }


//  var weather = 0;
//      if (weather <= 0) {
//         console.log("frezzing");
//     }else if (weather <= 10) {
//         console.log("cold");
//     } else if (weather <= 20) {
//         console.log("mild");
//     } else if (weather <= 30) {
//         console.log("warm");
//     } else {
//         console.log("hot");
//     }

//  var score = 0;
//     if (score <0) {
//         console.log ("Invalid score");    
//     }   else if (score >= 90) {
//         console.log("A");
//     } else if (score >=80) {
//         console.log("B");
//     }else if (score >=70) {
//         console.log("C");
//     } else if (score >=60) {
//         console.log("D");
//     } else {
//         console.log ("F");
//     }

//  let year = 0;
//     if (year <0) {
//         console.log ("Invalid year")
//     }
//     if (year % 400 === 0) {
//         console.log ("true");
//     } else if (year % 100 === 0) {
//         console.log ("false");
//     } else if (year % 4 === 0) {
    //     console.log ("true");
    // } else {
    //     console.log ("false");
    // }

const heading = document.getElementById("main-heading");
heading.style.color = "red";

console.log(heading);

const ul = document.querySelector("ul");
const newitem = document.createElement("li");

newitem.innerText = "x-man";

newitem.textContent = "x-man";

newitem.innerHTML = "<strong>x-man</strong>"

newitem.setAttribute("id", "main-heading");

newitem.classList.add("list-item");

ul.append(newitem);
console.log(ul)

const listitems = document.querySelectorAll(".list-item");

for (let i = 0; i < listitems.length; i++){
    listitems[i].style.fontsize ="200px"
}

console.log(listitems)