

const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const suggestionsBox = document.getElementById("suggested-questions");



const answers = {


    "hello": "Hey! How's your day going?",
    "hi": "Hello! How can I help you?",
    "how are you": "I'm doing great!",
    "what is your name": "I am the Digital Footprint Assistant!",
    "who made you": "I was created by Jerry!",
    "thank you": "You're welcome!",
    "bye": "Goodbye! Have a great day.",
    "who are you": "I am an rulebased helper",
    "good": "That's good to hear!",




    "what social media does the developer use":
        "The developer, which is Jerry, mainly uses Discord, Instagram and YouTube.",

    "what digital services does the developer use regularly":
        "The developer uses entertainment services such as Netflix, YouTube and Instagram.",

    "what activities does the developer use the internet for":
        "Jerry mainly uses the internet for research and communication.",

    "is the developer's online activity private or public":
        "It is private to keep him safe from potential danger online that could harm him.",



    "what generative ai tools does the developer use":
        "Jerry uses ChatGPT and Copilot.",

    "how does the developer use generative ai":
        "He uses it for research purposes and questions that he doesn't understand or know.",

    "how is the developer's digital footprint helping train ai":
        "When Jerry asks questions to AI, it helps them remember things about him, such as his favorite food or place. Even on Instagram, AI will collect data from the videos you watch.",

    "what is the first example of the developer's data training ai":
        "When Jerry is on ChatGPT, he asks questions about his hobbies or what he likes, and ChatGPT will save that in its system and next time it will remember his hobbies.",

    "what is the second example of the developer's data training ai":
        "The second example is that when Jerry is scrolling Reels on Instagram, an AI will look at the videos he's watching and give him more similar videos to his liking.",

    "what are the consequences of ai training for the developer":
        "It could access your private information and put you in danger if it gets leaked.",

    "what are the consequences for future ai systems":
        "The consequence is that people could get too addicted to it, and it will start taking over jobs in the world.",

    "what are the consequences for society":
        "People will start losing their jobs because AI is taking over them and lose a lot of money.",



    "what are three strategies to keep your digital footprint safe":
        `1. Enable multi-factor authentication on important apps such as Gmail or Outlook.

2. Change your privacy settings on websites that you go to.

3. Protect your password, make it strong and be careful of phishing emails.`,

    "how can you maintain an appropriate digital footprint":
        "It is almost impossible to delete your digital footprint, but you can try to limit the amount you leave behind.",


    "what is data permanence":
        "Data permanence is the history of digital storage techniques, which is data stored through various media.",

    "how can digital data remain permanent even after deleting files":
        "Even after you delete your files, it could still be inside your computer, whether it's inside your SSD or in unwritten parts of your computer."
};







function getAnswer(question) {
    question = question
        .toLowerCase()
        .trim()
        .replace(/[?!.,]/g, "")
        .replace(/[’‘]/g, "'")
        .replace(/\s+/g, " ");

    if (Object.hasOwn(answers, question)) {
        return answers[question];
    }

    return "I'm a rule-based assistant, so there are some questions I might not be able to answer.";
}

// Display messages
function addMessage(text, type) {
    const message = document.createElement("div");

    message.classList.add("message", type);
    message.textContent = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;

    return message;
}

// Send messages
let isResponding = false;

function sendMessage() {
    const question = userInput.value.trim();

    if (question === "" || isResponding) return;

    isResponding = true;

    addMessage(question, "user");

    userInput.value = "";
    userInput.focus();

    const typing = addMessage(
        "Searching for an answer...",
        "ai"
    );

    typing.classList.add("typing");

    setTimeout(() => {
        typing.remove();
        addMessage(getAnswer(question), "ai");
        isResponding = false;
    }, 1000);
}

// Send button
document.getElementById("send-button")
    .addEventListener("click", sendMessage);

// Enter key support
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});

// Automatically generate suggested questions
Object.keys(answers).slice(9).forEach(key => {

    const question =
        key.charAt(0).toUpperCase() + key.slice(1) + "?";

    const button = document.createElement("button");

    button.textContent = question;
    button.classList.add("question-btn");
    button.type = "button";

    button.addEventListener("click", () => {
        if (isResponding) return;

        userInput.value = question;
        sendMessage();
    });

    suggestionsBox.appendChild(button);
});
