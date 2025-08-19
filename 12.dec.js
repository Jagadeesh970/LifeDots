const table=document.querySelector("table");

const currentYear=2025;
const currentMonth=11; // July (0-based, so 6)

const noteBody=document.createElement("div");
noteBody.classList.add("noteBody");
document.body.append(noteBody);

const loggedInUser=JSON.parse(localStorage.getItem("loggedInUser"))[0];
const decemberData=JSON.parse(localStorage.getItem(`${loggedInUser}_decemberData`))||[];

table.addEventListener("click",(event)=>{
    const currentNumber=event.target.innerText;
    if(currentNumber===""){ return; }

    const existing=decemberData.find(obj=> obj.id===currentNumber);
    if(existing){
        const filterData=decemberData.filter(obj=>obj.id===currentNumber);
        
        const div=document.createElement("div");
        div.classList.add("submitDiv");

        const mainDiv=document.createElement("div");
        mainDiv.classList.add("mainDiv");
        const h1=document.createElement("h1");
        h1.classList.add("noteHead");
        const string=`${currentNumber}/${currentMonth+1}/${currentYear}`;
        h1.innerText=string;

        const h3=document.createElement("h3");
        h3.innerText="Your's Day: ";
        const text=document.createElement("p");
        text.innerText=filterData[0].text;

        const workH3=document.createElement("h3");
        workH3.innerText=`Hours worked : ${filterData[0].hours}`;  

        const moodH3=document.createElement("h3");
        const arr=["Happy 😊","Neutral 😐","Sad 😢"];
        const mood=filterData[0].mood;
        if(mood==="happy"){ moodH3.innerText=`mood : ${arr[0]}`; }
        else if(mood==="neutral"){ moodH3.innerText=`mood : ${arr[1]}`; }
        else{ moodH3.innerText=`mood : ${arr[2]}`; }

        const removeButton=document.createElement("button");
        removeButton.innerText="remove";
        removeButton.classList.add("removeButton");

        div.append(h1);
        mainDiv.append(h3,text,workH3,moodH3,removeButton);
        div.append(mainDiv);
        noteBody.append(div);

        removeButton.addEventListener("click",(event)=>{
            const element=event.target.parentElement;
            element.parentElement.remove();
        })
    }
    else{
        const div=document.createElement("div");
        div.classList.add("note");

        const h1=document.createElement("h1");
        const form=document.createElement("form");

        const textLabel=document.createElement("label");
        textLabel.innerText="How is your day:";
        const input=document.createElement("textarea");
        const button=document.createElement("button");

        input.setAttribute("spellcheck","false");
        form.classList.add("noteForm");
        input.setAttribute("rows","4");
        button.setAttribute("type","submit");
        button.innerText="ADD";
        h1.classList.add("noteHead");
        
        const hoursLabel=document.createElement("label");
        hoursLabel.innerText="Working hours: ";
        const hourseInput=document.createElement("input");
        hourseInput.setAttribute("type","number");
        hourseInput.min=0;
        hourseInput.max=24;

        const moodLabel=document.createElement("label");
        moodLabel.innerText="mood:";
        const moodSelect=document.createElement("select");
        ["Happy 😊","Neutral 😐","Sad 😢"].forEach(m=>{
            const opt=document.createElement("option");
            opt.value=m.split(" ")[0].toLowerCase();
            opt.innerText=m;
            moodSelect.append(opt);
        });

        const string=`${currentNumber}/${currentMonth+1}/${currentYear}`;
        h1.innerText=string;

        div.append(h1);
        form.append(textLabel,input,hoursLabel,hourseInput,moodLabel,moodSelect,button);
        div.append(form);

        noteBody.append(div);

        form.addEventListener("submit",(event)=>{
            event.preventDefault();
            const textData=form[0].value;
            const hoursData=form[1].value;
            const moodData=form[2].value;
            const Data={};
            Data.id=currentNumber;
            Data.text=textData;
            Data.hours=hoursData;
            Data.mood=moodData;
            decemberData.push(Data);
            localStorage.setItem(`${loggedInUser}_decemberData`,JSON.stringify(decemberData));
            div.remove();
        })
    }
})
