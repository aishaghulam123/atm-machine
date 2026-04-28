let box = document.getElementsByClassName("box");
function cardAnimation() {
  document.getElementsByClassName("img")[0].className = "img-animation";

  let button = document.createElement("button");
  button.innerHTML = "Enter Pin";
  button.setAttribute("onclick", "pinPage()");

  let insert = document.getElementById("insert");
  console.log(box);
  box[0].insertBefore(button, insert);
  insert.style.display = "none";
}

function pinPage() {
  window.location.href = "pin.html";
}

//////////pin page

const boxes = document.querySelectorAll(".pin-boxes"); 
let userPin = "";
const correctPin = "1234";

function pressKey(num) {
  if (userPin.length < 4) {
    userPin = userPin + num;

    let currentIndex = userPin.length - 1;

    boxes[currentIndex].innerHTML = '<i class="fa-solid fa-asterisk"></i>';

    if (userPin.length === 4) {
      validateUserPin();
    }
  }
}

function validateUserPin() {
  if (userPin === correctPin) {
    for (let i = 0; i < boxes.length; i++) {
      boxes[i].style.color = "green";
      boxes[i].style.transform = "scale(1.1)";
      boxes[i].style.transition = "all 0.5s ease-in-out infinite";
    }

    setTimeout(function () {
      window.location.href = "service.html";
    }, 700);
  } else {

    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Invalid Pin! Please try again",
    });

    resetPin();
  }
}

function resetPin() {
  userPin = "";
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerText = ""; 
    boxes[i].style.color = "black";
  }
}

///////////////////// service page
function goToService(serviceName) {
  sessionStorage.setItem("selectedService", serviceName);
  window.location.href = "complete.html";
}

/////////////////////complete page
let currentBalance = Number(sessionStorage.getItem("atm_balance"));

if (!currentBalance) {
  currentBalance = 5000;
  sessionStorage.setItem("atm_balance", "5000");
}

// service name
window.onload = function () {
  let service = sessionStorage.getItem("selectedService");
  document.getElementById("service-title").innerText = service.toUpperCase();

  if (service === "transfer") {
    document.getElementById("accNumber").style.display = "block";
  }
};

///////////// services
function startTransaction() {
  let service = sessionStorage.getItem("selectedService");
let amount = Number(document.getElementById("userAmount").value);
  let currentBalance = Number(sessionStorage.getItem("atm_balance")) || 5000;

  if (amount <= 0 || isNaN(amount)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter a valid amount!",
    });
    return;
  }


///////////// transfer
  if (service === "transfer") {
    let accNo = document.getElementById("accNumber").value;
  
  if (accNo.length < 5) {
    Swal.fire({
      icon: "error",
      title: "Please enter a valid account number!",
    });
    return;
  }
  if (amount <= currentBalance) {
    currentBalance -= amount;
    Swal.fire({
      title: "Good job!",
      text: `Rs. ${amount} successfully transfer to Account: ${accNo}` ,
      icon: "success",
       timer: 1500,
       showConfirmButton: false
    });
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Insufficient Balance!",
      text: "You do not have enough balance for this transfer.",
    });
    return;
  }
  
}
///////////////// withdraw and deposit
 if (service === 'withdraw') {
        if (amount <= currentBalance) {
            currentBalance -= amount;

            confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

           Swal.fire({
     
      text: "Cash Withdraw! ",
      icon: "success",
      timer: 1500,
       showConfirmButton: false
    });
        } else {
            Swal.fire({
      icon: "error",
      title: "Insufficient Balance!",
    });
            return;
        }
    } 
    else if (service === 'deposit') {
        currentBalance += amount;
         confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

           Swal.fire({
     
      text: "Cash Deposit ",
      icon: "success",
       timer: 1500,
       showConfirmButton: false
    });
    }


    sessionStorage.setItem('atm_balance', currentBalance);
setTimeout(function () {
      window.location.href = "index.html";
    }, 2000);
}


/////////////////// balanace
function checkBalance() {
    let bal = sessionStorage.getItem('atm_balance') || 5000;
   Swal.fire({
  text:` Your Balance is Rs. ${bal} `,
  imageUrl: "./cash.png",
  imageWidth: 400,
  imageHeight: 200,
  imageAlt: "Custom image"
});
}

