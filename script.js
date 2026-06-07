const Button=document.getElementById("Calculate");
const chatToggle = document.querySelector(".chat-toggle");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.querySelector(".chat-close");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatMessages = document.getElementById("chatMessages");

const advice = {
    Underweight: {
        tips: [
            "Eat calorie-dense foods like avocados, nuts, and peanut butter.",
            "Add strength training to build muscle mass.",
            "Eat 5-6 smaller meals throughout the day instead of 3 large ones.",
            "Try high-calorie smoothies with milk, banana, and protein powder.",
            "Consider consulting a nutritionist if needed."
        ],
        meals: [
            "Avocado toast with scrambled eggs",
            "Peanut butter banana smoothie",
            "Chicken breast with rice and avocado",
            "Salmon with sweet potato and veggies",
            "Oatmeal with nuts and honey"
        ]
    },
    Healthy: {
        tips: [
            "Keep maintaining your balanced diet and active lifestyle.",
            "Stay hydrated and focus on whole foods.",
            "Regular exercise and good sleep are key.",
            "Avoid fad diets and stick to sustainable habits."
        ],
        meals: [
            "Mediterranean salad with grilled chicken",
            "Grilled fish with roasted vegetables",
            "Whole grain wrap with hummus and veggies",
            "Greek yogurt with berries and granola",
            "Quinoa bowl with mixed greens"
        ]
    },
    Overweight: {
        tips: [
            "Reduce sugary drinks and fast food intake.",
            "Increase daily walking and cardio workouts.",
            "Use smaller plates to control portions.",
            "Track your calories and stay consistent."
        ],
        meals: [
            "Grilled chicken salad (no heavy dressing)",
            "Vegetable soup with lean protein",
            "Steamed fish with steamed broccoli",
            "Oatmeal with berries (no sugar)",
            "Green salad with olive oil dressing"
        ]
    },
    Obese: {
        tips: [
            "Consider consulting a healthcare professional for a plan.",
            "Focus on whole foods over processed snacks.",
            "Start with low-impact exercises like walking.",
            "Monitor portion sizes carefully and eat slowly."
        ],
        meals: [
            "Green smoothie (spinach, apple, ginger)",
            "Grilled vegetables with quinoa",
            "Lean chicken breast and mixed greens",
            "Vegetable stir-fry with tofu",
            "Boiled eggs and whole wheat toast"
        ]
    }
};

function addMessage(text, sender) {
    const div = document.createElement("div");
    div.classList.add("message", sender);
    div.innerHTML = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderAdvice(status) {
    const data = advice[status];
    if (!data) return;
    let html = `<strong>Tips:</strong><br/>`;
    data.tips.forEach((t, i) => {
        html += `<div class="chat-tip">${i + 1}. ${t}</div>`;
    });
    html += `<br/><strong>Recommended meals:</strong><ul class="chat-meal">`;
    data.meals.forEach(m => {
        html += `<li>${m}</li>`;
    });
    html += `</ul>`;
    addMessage(html, "bot");
}

function handleChat() {
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    chatInput.value = "";
    const lower = text.toLowerCase();
    if (lower.includes("underweight")) renderAdvice("Underweight");
    else if (lower.includes("healthy") || lower.includes("normal")) renderAdvice("Healthy");
    else if (lower.includes("overweight")) renderAdvice("Overweight");
    else if (lower.includes("obese")) renderAdvice("Obese");
    else if (lower.includes("tip")) addMessage("Sorry, please calculate your BMI first or tell me your status so I can give specific tips.", "bot");
    else if (lower.includes("meal") || lower.includes("food") || lower.includes("eat")) addMessage("Share your BMI status (Underweight, Healthy, Overweight, or Obese) and I will recommend meals.", "bot");
    else if (lower.includes("increase weight") || lower.includes("gain weight")) renderAdvice("Underweight");
    else if (lower.includes("reduce") || lower.includes("lose weight")) renderAdvice("Overweight");
    else addMessage("You can ask me about Underweight, Healthy, Overweight, or Obese. I will share tips and meals based on your status.", "bot");
}

Button.addEventListener("click", function() {
    let Height = document.querySelector("#Height").value;
    let Weight = document.querySelector("#Weight").value;
    if (Height === "" || Weight === "") {
        alert("PLEASE FILL ALL INPUTS FIELDS !!");
        return;
    }
    Height = Height / 100;
    let BMI = (Weight) / (Height * Height);
    BMI = BMI.toFixed(2);
    document.querySelector("#Output").innerHTML = BMI;
    let Status = "";
    if (BMI < 18.5) Status = "Underweight";
    else if (BMI < 24.9) Status = "Healthy";
    else if (BMI < 29.9) Status = "Overweight";
    else Status = "Obese";
    document.querySelector(".BmiResult").innerHTML = `You Are <span>${Status}</span>`;
    setTimeout(() => {
        addMessage(`Your BMI is <strong>${BMI}</strong> — Status: <strong>${Status}</strong>`, "bot");
        renderAdvice(Status);
    }, 300);
});

chatToggle.addEventListener("click", () => chatPanel.classList.toggle("open"));
chatClose.addEventListener("click", () => chatPanel.classList.remove("open"));
chatSend.addEventListener("click", handleChat);
chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleChat();
});


