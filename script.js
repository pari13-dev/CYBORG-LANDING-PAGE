function explore() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}

// Technology Card Details
function showDetails(type) {
    const information = {
        ai: {
            title: "Artificial Intelligence",
            text: "Artificial Intelligence (AI) enables computers and machines to perform tasks that usually require human intelligence. Examples include voice assistants, chatbots and image recognition."
        },

        robotics: {
            title: "Robotics",
            text: "Robotics is the field of designing, building and programming robots. Robots are used in manufacturing, healthcare, research and space exploration."
        },

        iot: {
            title: "Internet of Things",
            text: "The Internet of Things connects physical devices to the internet. Smart watches, smart home devices and connected sensors are examples of IoT."
        },

        ml: {
            title: "Machine Learning",
            text: "Machine Learning is a part of AI that allows computers to learn patterns from data and make predictions without being explicitly programmed for every task."
        }
    };

    const details = document.getElementById("technologyDetails");

    document.getElementById("detailTitle").textContent =
        information[type].title;

    document.getElementById("detailText").textContent =
        information[type].text;

    details.style.display = "block";

    details.scrollIntoView({
        behavior: "smooth"
    });
}

function closeDetails() {
    document.getElementById("technologyDetails").style.display = "none";
}

// Dark and Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    themeBtn.textContent =
        document.body.classList.contains("light-mode")
        ? "🌙" : "☀️";
});

// Registration Form Demo
const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const college = document.getElementById("college").value.trim();

    if (!name || !email || !college) {
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your demo registration is complete.";

    form.reset();
});