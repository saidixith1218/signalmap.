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

// LOAD DATA WHEN WEBSITE OPENS

window.onload = function() {
updateDashboard();
};
