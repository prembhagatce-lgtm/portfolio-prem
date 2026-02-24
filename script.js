const form = document.getElementById("feedbackForm");
const successMsg = document.getElementById("successMsg");
const list = document.getElementById("list");

function loadFeedback() {
    const data = JSON.parse(localStorage.getItem("feedback")) || [];
    list.innerHTML = "";

    data.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name + " (" + item.email + "): " + item.message;
        list.appendChild(li);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Name cannot be empty");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Enter valid email");
        return;
    }

    const feedbackData = JSON.parse(localStorage.getItem("feedback")) || [];

    feedbackData.push({ name, email, message });

    localStorage.setItem("feedback", JSON.stringify(feedbackData));

    successMsg.textContent = "✅ Feedback submitted successfully!";

    form.reset();

    loadFeedback();
});

loadFeedback();
