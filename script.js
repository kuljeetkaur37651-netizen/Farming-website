
// ===================================
// AGRIGROW - MAIN JAVASCRIPT
// ===================================


// 1. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


// 2. CROP SEARCH FILTER
const cropSearch = document.getElementById("cropSearch");
const cropCards = document.querySelectorAll(".crop-card");
const noCrops = document.getElementById("noCrops");

cropSearch.addEventListener("input", () => {
    const searchValue = cropSearch.value.toLowerCase().trim();
    let visibleCount = 0;

    cropCards.forEach(card => {
        const cropName = card.dataset.name.toLowerCase();
        const cropText = card.textContent.toLowerCase();

        const matches =
            cropName.includes(searchValue) ||
            cropText.includes(searchValue);

        card.style.display = matches ? "block" : "none";

        if (matches) visibleCount++;
    });

    noCrops.classList.toggle("hidden", visibleCount !== 0);
});


// 3. INPUT VALIDATION
function getPositiveNumber(id) {
    const value = document.getElementById(id).value;
    const number = Number(value);

    if (value.trim() === "" || !Number.isFinite(number) || number < 0) {
        return null;
    }

    return number;
}


// 4. SEED CALCULATOR
document.getElementById("seedButton").addEventListener("click", () => {

    const land = getPositiveNumber("land");
    const rate = getPositiveNumber("seedRate");
    const result = document.getElementById("seedResult");

    if (land === null || rate === null || land === 0 || rate === 0) {
        result.textContent = "Please enter valid positive values.";
        return;
    }

    const totalSeeds = land * rate;

    result.textContent =
        `Required Seeds: ${totalSeeds.toFixed(2)} kg`;
});


// 5. FERTILIZER CALCULATOR
document.getElementById("fertButton").addEventListener("click", () => {

    const land = getPositiveNumber("fertLand");
    const rate = getPositiveNumber("fertRate");
    const result = document.getElementById("fertResult");

    if (land === null || rate === null || land === 0 || rate === 0) {
        result.textContent = "Please enter valid positive values.";
        return;
    }

    const fertilizer = land * rate;

    result.textContent =
        `Required Fertilizer: ${fertilizer.toFixed(2)} kg`;
});


// 6. FARM PROFIT CALCULATOR
document.getElementById("profitButton").addEventListener("click", () => {

    const income = getPositiveNumber("income");
    const expense = getPositiveNumber("expense");
    const result = document.getElementById("profitResult");

    if (income === null || expense === null) {
        result.textContent = "Please enter valid income and expenses.";
        return;
    }

    const profit = income - expense;

    if (profit > 0) {
        result.textContent =
            `Your Profit: ₹${profit.toLocaleString("en-IN")}`;
    } else if (profit < 0) {
        result.textContent =
            `Your Loss: ₹${Math.abs(profit).toLocaleString("en-IN")}`;
    } else {
        result.textContent = "Your farm has reached break-even.";
    }
});


// 7. WEATHER API
// Create a free API key at https://openweathermap.org/api
// Replace the text below with your actual API key.

const WEATHER_API_KEY = "YOUR_OPENWEATHER_API_KEY";

const weatherForm = document.getElementById("weatherForm");
const weatherResult = document.getElementById("weatherResult");

weatherForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        weatherResult.textContent = "Please enter a city name.";
        return;
    }

    if (WEATHER_API_KEY === "YOUR_OPENWEATHER_API_KEY") {
        weatherResult.textContent =
            "Please configure your OpenWeather API key in script.js.";
        return;
    }

    weatherResult.textContent = "Loading weather information...";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(WEATHER_API_KEY)}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather information not available.");
        }

        const data = await response.json();

        const temperature = data.main.temp;
        const humidity = data.main.humidity;
        const wind = data.wind.speed;
        const condition = data.weather[0].description;

        weatherResult.innerHTML = `
            <h3>${data.name}</h3>
            <h2>${temperature.toFixed(1)}°C</h2>
            <p>🌤️ ${condition}</p>
            <p>💧 Humidity: ${humidity}%</p>
            <p>💨 Wind Speed: ${wind} m/s</p>
        `;

    } catch (error) {

        weatherResult.textContent =
            "Unable to load weather. Please check the city name or try again.";

        console.error(error);
    }
});


// 8. CONTACT FORM WITH LOCAL STORAGE
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const contact = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim(),
        date: new Date().toISOString()
    };

    if (!contact.name || !contact.email ||
        !contact.subject || !contact.message) {

        document.getElementById("contactStatus").textContent =
            "Please fill in all fields.";

        return;
    }

    try {
        const savedContacts = JSON.parse(
            localStorage.getItem("agriGrowContacts") || "[]"
        );

        if (!Array.isArray(savedContacts)) {
            throw new Error("Invalid saved data");
        }

        savedContacts.push(contact);

        localStorage.setItem(
            "agriGrowContacts",
            JSON.stringify(savedContacts)
        );

        document.getElementById("contactStatus").textContent =
            "Your message has been saved successfully!";

        contactForm.reset();

    } catch (error) {

        document.getElementById("contactStatus").textContent =
            "Unable to save your message. Please try again.";

        console.error(error);
    }
});


// 9. AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// 10. BACK TO TOP BUTTON
const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 11. SAVE FARMER PREFERENCES
function saveFarmerPreference(key, value) {

    try {
        localStorage.setItem(
            `agriGrow_${key}`,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {
        console.error("Unable to save preference:", error);
        return false;
    }
}

function getFarmerPreference(key) {

    try {
        const saved = localStorage.getItem(`agriGrow_${key}`);

        return saved ? JSON.parse(saved) : null;

    } catch (error) {
        console.error("Unable to read preference:", error);
        return null;
    }
}


// Example usage:
// saveFarmerPreference("favoriteCrop", "Wheat");
// console.log(getFarmerPreference("favoriteCrop"));


// WEBSITE INITIALIZATION
console.log("🌱 AgriGrow Farming Website Loaded Successfully!");
