
// =====================================
// STUDENT USAGE ANALYSIS DASHBOARD
// =====================================

// Sample data for frontend demonstration.
// Replace with actual dataset values later.

const studentData = [
    { social: 3.5, ai: 2.2, cluster: 0 },
    { social: 5.0, ai: 1.5, cluster: 1 },
    { social: 2.0, ai: 4.0, cluster: 2 },
    { social: 4.5, ai: 2.5, cluster: 0 },
    { social: 6.0, ai: 1.0, cluster: 1 },
    { social: 2.5, ai: 3.5, cluster: 2 }
];

// =====================================
// DASHBOARD STATISTICS
// =====================================

function calculateAverage(data, key) {
    const total = data.reduce((sum, item) => sum + item[key], 0);
    return (total / data.length).toFixed(2);
}

function updateStatistics() {
    const avgSocial = calculateAverage(studentData, "social");
    const avgAI = calculateAverage(studentData, "ai");

    const socialElement = document.getElementById("avgSocial");
    const aiElement = document.getElementById("avgAI");

    if (socialElement) socialElement.textContent = avgSocial + " hrs";
    if (aiElement) aiElement.textContent = avgAI + " hrs";
}

// =====================================
// USAGE CHART
// =====================================

function createUsageChart() {
    const canvas = document.getElementById("usageChart");

    if (!canvas || typeof Chart === "undefined") return;

    new Chart(canvas, {
        type: "bar",

        data: {
            labels: [
                "Social Media Usage",
                "AI Tool Usage"
            ],

            datasets: [{
                label: "Average Daily Usage",
                data: [
                    Number(calculateAverage(studentData, "social")),
                    Number(calculateAverage(studentData, "ai"))
                ],

                backgroundColor: [
                    "#2563eb",
                    "#16a34a"
                ],

                borderRadius: 8
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Hours per day"
                    }
                }
            }
        }
    });
}

// =====================================
// CLUSTER ANALYSIS
// =====================================

function analyzeClusters() {
    const clusterCounts = {};

    studentData.forEach(student => {
        const cluster = student.cluster;

        clusterCounts[cluster] =
            (clusterCounts[cluster] || 0) + 1;
    });

    console.log("Cluster Distribution:", clusterCounts);

    return clusterCounts;
}

// =====================================
// STUDENT USAGE INPUT
// =====================================

function analyzeStudent() {
    const socialInput = document.getElementById("socialHours");
    const aiInput = document.getElementById("aiHours");
    const result = document.getElementById("analysisResult");

    if (!socialInput || !aiInput || !result) return;

    const social = Number(socialInput.value);
    const ai = Number(aiInput.value);

    if (
        socialInput.value.trim() === "" ||
        aiInput.value.trim() === "" ||
        !Number.isFinite(social) ||
        !Number.isFinite(ai) ||
        social < 0 || ai < 0 ||
        social > 24 || ai > 24
    ) {
        result.textContent = "Please enter valid daily hours between 0 and 24.";
        return;
    }

    let message = "";

    if (social > ai) {
        message = "Your reported social media usage is higher than your AI tool usage.";
    } else if (ai > social) {
        message = "Your reported AI tool usage is higher than your social media usage.";
    } else {
        message = "Your reported AI and social media usage hours are equal.";
    }

    result.textContent = message;
}

// =====================================
// INITIALIZE DASHBOARD
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    updateStatistics();
    createUsageChart();
    analyzeClusters();

    const analyzeButton = document.getElementById("analyzeButton");

    if (analyzeButton) {
        analyzeButton.addEventListener("click", analyzeStudent);
    }

    console.log("Student Usage Dashboard Loaded Successfully!");
});
