const form=document.querySelector("form");

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const username=form.elements[0].value.trim();
    const password=form.elements[1].value.trim();
    const userdata=JSON.parse(localStorage.getItem("users"));
    if(!username || !password){
        alert("fill both username and password");
        return;
    }
    const found=userdata.find((user)=>user.username===username && user.password===password);
    if(found){
        alert("Successfully logged in!!!!");
        const loggedIn=[username,password];
        localStorage.setItem("loggedInUser",JSON.stringify(loggedIn));
        window.location.href = "index.html";
    }
    else{
        alert("User not found");
    }
});

// console.dir(userdata);