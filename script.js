let compliments = [
    "желаю побольше денег",
    "побольше ярких моментов",
    "здоровья, счастье",
];

function generate() {
    let compliment = compliments[Math.floor(Math.random() * compliments.length)];
    document.getElementById("output").innerText = compliment;
}