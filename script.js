const scanButton = document.getElementById("scanBtn");

const userInput = document.getElementById("userInput");

const result = document.getElementById("result");
const clearButton = document.getElementById("clearBtn");

let warningPhrases = [
    {
        phrase: "only 2 items left",
        type: "Fake Urgency",
        explanation: "This message may create pressure to purchase quickly."
    },

    {
        phrase: "offer expires in 5 minutes",
        type: "Fake Urgency",
        explanation: "This message may create artificial time pressure."
    },

    {
        phrase: "limited time offer",
        type: "Fake Urgency",
        explanation: "This message uses time-sensitive language."
    },

    {
        phrase: "hurry up",
        type: "Fake Urgency",
        explanation: "This message encourages users to act quickly."
    },

    {
        phrase: "last chance",
        type: "Fake Urgency",
        explanation: "This message may create fear of missing out."
    },
    {
    phrase: "i don't want to save money",
    type: "Confirmshaming",
    explanation: "This wording may make users feel guilty for rejecting an offer."
    },
    {
    phrase: "i prefer paying full price",
    type: "Confirmshaming",
    explanation: "This wording may shame users for declining a discount."
    },
    {
    phrase: "i don't care about getting discounts",
    type: "Confirmshaming",
    explanation: "This wording may use guilt to influence the user's choice."
    }
];



scanButton.addEventListener("click", function() {

    let text = userInput.value.toLowerCase();
    if (text.trim() === "") {
    result.innerHTML = "Please enter some website text first!";
    return;
}

    let detected = [];

    for (let phrase of warningPhrases) {

        if (text.includes(phrase.phrase)) {

            detected.push(phrase);

        }

    }

   if (detected.length > 0) {

    result.innerHTML = `
    <h3>Possible Dark Patterns Found!</h3>
    <p>Total warning phrases detected: ${detected.length}</p>
`;
    for (let item of detected) {

        result.innerHTML += `
            <div>
                <h4>${item.type}</h4>
                <p>Detected phrase: ${item.phrase}</p>
                <p>${item.explanation}</p>
            </div>
        `;

    }

} 

    else {

        result.innerHTML = "No matching warning phrases found.";

    }

});
clearButton.addEventListener("click", function() {
    userInput.value = "";
    result.innerHTML = "";
});