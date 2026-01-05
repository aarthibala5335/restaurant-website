const status = document.getElementById("status");
const hour = new Date().getHours();

if (hour >= 10 && hour < 22) {
    status.innerHTML = "🟢 We are OPEN now!";
    status.style.color = "green";
} else {
    status.innerHTML = "🔴 Sorry, we are CLOSED now.";
    status.style.color = "red";
}
