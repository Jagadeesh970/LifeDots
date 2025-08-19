const form=document.querySelector("form");

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const username=form.elements[0].value.trim();
    const email=form.elements[1].value.trim();
    const password=form.elements[2].value.trim();
    const confirm=form.elements[3].value.trim();
    const users=JSON.parse(localStorage.getItem("users"))||[];
    if(!username || !email || !password || !confirm){
        alert("Please fill all fields");
    }
    if(password!==confirm){
        alert("passwords not match");
        return;
    }

    const userdata={username,password,email};
    users.push(userdata);
    localStorage.setItem("users",JSON.stringify(users));
    alert("Signup Successfull!! You can login now");
    window.location.href="login.html";
});