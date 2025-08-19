const welcomeBlock = document.querySelector(".welcome");

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
const username = loggedInUser[0];

let text = "Hello " + username;
welcomeBlock.innerText = text;

const monthBlock = document.querySelector(".monthblock");

monthBlock.addEventListener("click", (event) => {
    // Check if the clicked element has an ID (1-12)
    switch (event.target.id) {
        case "1":
            window.location.href = "1.january.html";
            break;
        case "2":
            window.location.href = "2.february.html";
            break;
        case "3":
            window.location.href = "3.march.html";
            break;
        case "4":
            window.location.href = "4.april.html";
            break;
        case "5":
            window.location.href = "5.may.html";
            break;
        case "6":
            window.location.href = "6.june.html";
            break;
        case "7":
            window.location.href = "7.july.html";
            break;
        case "8":
            window.location.href = "8.august.html";
            break;
        case "9":
            window.location.href = "9.september.html";
            break;
        case "10":
            window.location.href = "10.october.html";
            break;
        case "11":
            window.location.href = "11.november.html";
            break;
        case "12":
            window.location.href = "12.december.html";
            break;
    }
});
