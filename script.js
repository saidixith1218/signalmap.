// NETWORK CONNECTIVITY TEST

async function testNetwork() {
const result = document.getElementById("networkResult");

result.innerHTML = "⏳ Testing network connectivity...";

const start = performance.now();

try {
    const response = await fetch(
        "https://www.google.com/generate_204",
        { mode: "no-cors", cache: "no-store" }
    );

    const end = performance.now();
    const latency = Math.round(end - start);

    result.innerHTML = `
        <h3>🟢 Internet Connection Available</h3>
        <p>Approximate response time: ${latency} ms</p>
        <p>Connection type: ${navigator.connection?.effectiveType || "Unknown"}</p>
        <p>Network status: ${navigator.onLine ? "Online" : "Offline"}</p>
    `;

} catch (error) {
    result.innerHTML = `
        <h3>🔴 Connection Test Failed</h3>
        <p>Unable to complete the connectivity test.</p>
    `;
}

}

// SUBMIT NETWORK REPORT

function submitReport() {

const location = document.getElementById("location").value.trim();
const signal = document.getElementById("signal").value;
const provider = document.getElementById("provider").value.trim();

if (!location || !signal || !provider) {
    alert("Please fill in all fields!");
    return;
}

const report = {
    location: location,
    signal: signal,
    provider: provider,
    date: new Date().toLocaleString()
};

let reports = JSON.parse(localStorage.getItem("reports")) || [];

reports.push(report);

localStorage.setItem("reports", JSON.stringify(reports));

document.getElementById("reportMessage").innerHTML =
    "✅ Report submitted successfully!";

document.getElementById("location").value = "";
document.getElementById("signal").value = "";
document.getElementById("provider").value = "";

updateDashboard();

}

// UPDATE DASHBOARD

function updateDashboard() {

const reports = JSON.parse(localStorage.getItem("reports")) || [];

const total = reports.length;

const poor = reports.filter(
    report => report.signal === "Poor"
).length;

document.getElementById("totalReports").innerText = total;

document.getElementById("poorReports").innerText = poor;

const list = document.getElementById("reportsList");

if (reports.length === 0) {
    list.innerHTML = "<p>No reports submitted yet.</p>";
    return;
}

list.innerHTML = "";

reports.slice().reverse().forEach(report => {

    const card = document.createElement("div");

    card.className = "report-card";

    const heading = document.createElement("h3");
    heading.textContent = "📍 " + report.location;

    const quality = document.createElement("p");
    quality.textContent = "Signal: " + report.signal;

    const provider = document.createElement("p");
    provider.textContent = "Provider: " + report.provider;

    const date = document.createElement("small");
    date.textContent = report.date;

    card.append(heading, quality, provider, date);

    list.appendChild(card);

});

}
// INTERACTIVE CAMPUS MAP

function initializeMap() {

const mapElement = document.getElementById("campusMap");

if (!mapElement || typeof L === "undefined") {
    return;
}

const map = L.map("campusMap").setView([15.1394, 76.9214], 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const locations = [
    {
        name: "College Main Building",
        lat: 15.1394,
        lng: 76.9214,
        signal: "Good",
        color: "green"
    },
    {
        name: "College Library",
        lat: 15.1400,
        lng: 76.9220,
        signal: "Moderate",
        color: "orange"
    },
    {
        name: "College Hostel",
        lat: 15.1385,
        lng: 76.9230,
        signal: "Poor",
        color: "red"
    }
];

locations.forEach(location => {

    L.circleMarker([location.lat, location.lng], {
        radius: 10,
        color: location.color,
        fillColor: location.color,
        fillOpacity: 0.8
    })
    .addTo(map)
    .bindPopup(
        `<b>${location.name}</b><br>Sample signal: ${location.signal}`
    );

});

}

window.addEventListener("load", initializeMap);
// LOAD DATA WHEN WEBSITE OPENS

window.onload = function() {
updateDashboard();
};
