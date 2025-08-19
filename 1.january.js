const table = document.querySelector("table");

const currentYear = 2025;
const currentMonth = 0; // January (0-based if you were doing +1 later)

const noteBody = document.createElement("div");
noteBody.classList.add("noteBody");
document.body.append(noteBody);

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))[0];
const januaryData = JSON.parse(localStorage.getItem(`${loggedInUser}_januaryData`)) || [];

table.addEventListener("click", (event) => {
    const currentNumber = event.target.innerText;
    if (currentNumber === "") { return; }

    const existing = januaryData.find(obj => obj.id === currentNumber);
    if (existing) {
        const div = document.createElement("div");
        div.classList.add("submitDiv");

        const mainDiv = document.createElement("div");
        mainDiv.classList.add("mainDiv");

        const h1 = document.createElement("h1");
        h1.classList.add("noteHead");
        h1.innerText = `${currentNumber}/${currentMonth + 1}/${currentYear}`;

        const h3 = document.createElement("h3");
        h3.innerText = "Your's Day: ";

        const text = document.createElement("p");
        text.innerText = existing.text;

        const workH3 = document.createElement("h3");
        workH3.innerText = `Hours worked : ${existing.hours}`;

        const moodH3 = document.createElement("h3");
        const arr = ["Happy 😊", "Neutral 😐", "Sad 😢"];
        const mood = existing.mood;
        if (mood === "happy") { moodH3.innerText = `Mood : ${arr[0]}`; }
        else if (mood === "neutral") { moodH3.innerText = `Mood : ${arr[1]}`; }
        else { moodH3.innerText = `Mood : ${arr[2]}`; }

        const removeButton = document.createElement("button");
        removeButton.innerText = "remove";
        removeButton.classList.add("removeButton");

        div.append(h1);
        mainDiv.append(h3, text, workH3, moodH3, removeButton);
        div.append(mainDiv);
        noteBody.append(div);

        removeButton.addEventListener("click", (event) => {
            const element = event.target.parentElement;
            element.parentElement.remove();
        });
    }
    else {
        const div = document.createElement("div");
        div.classList.add("note");

        const h1 = document.createElement("h1");
        h1.classList.add("noteHead");
        h1.innerText = `${currentNumber}/${currentMonth + 1}/${currentYear}`;

        const form = document.createElement("form");
        form.classList.add("noteForm");

        const textLabel = document.createElement("label");
        textLabel.innerText = "How is your day:";
        const input = document.createElement("textarea");
        input.setAttribute("spellcheck", "false");
        input.setAttribute("rows", "4");

        const hoursLabel = document.createElement("label");
        hoursLabel.innerText = "Working hours:";
        const hoursInput = document.createElement("input");
        hoursInput.setAttribute("type", "number");
        hoursInput.min = 0;
        hoursInput.max = 24;

        const moodLabel = document.createElement("label");
        moodLabel.innerText = "Mood:";
        const moodSelect = document.createElement("select");
        ["Happy 😊", "Neutral 😐", "Sad 😢"].forEach(m => {
            const opt = document.createElement("option");
            opt.value = m.split(" ")[0].toLowerCase();
            opt.innerText = m;
            moodSelect.append(opt);
        });

        const button = document.createElement("button");
        button.setAttribute("type", "submit");
        button.innerText = "ADD";

        form.append(textLabel, input, hoursLabel, hoursInput, moodLabel, moodSelect, button);
        div.append(h1, form);
        noteBody.append(div);

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const textData = form[0].value;
            const hoursData = form[1].value;
            const moodData = form[2].value;
            const Data = {
                id: currentNumber,
                text: textData,
                hours: hoursData,
                mood: moodData
            };
            januaryData.push(Data);
            localStorage.setItem(`${loggedInUser}_januaryData`, JSON.stringify(januaryData));
            div.remove();
        });
    }
});
