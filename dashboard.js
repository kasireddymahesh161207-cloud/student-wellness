document.addEventListener('DOMContentLoaded', function() {
    const entries = JSON.parse(localStorage.getItem('wellnessEntries')) || [];
    if (entries.length === 0) {
        alert('No data available. Please complete some check-ins first.');
        window.location.href = 'index.html';
        return;
    }
    renderTrendChart(entries);
    renderDistributionChart(entries);

    document.getElementById('export-data').addEventListener('click', function() {
        exportData(entries);
    });
});

function renderTrendChart(entries) {
    const ctx = document.getElementById('moodChart').getContext('2d');
    const moodMap = { happy: 5, excited: 4, calm: 3, anxious: 2, stressed: 1, sad: 0 };
    const data = entries.map(entry => ({
        x: entry.date,
        y: moodMap[entry.mood] || 3
    }));
    new Chart(ctx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'Mood Level',
                data: data,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                fill: true,
            }]
        },
        options: {
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'day'
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 5,
                    ticks: {
                        callback: function(value) {
                            const reverseMap = { 0: 'Sad', 1: 'Stressed', 2: 'Anxious', 3: 'Calm', 4: 'Excited', 5: 'Happy' };
                            return reverseMap[value] || '';
                        }
                    }
                }
            }
        }
    });
}

function renderDistributionChart(entries) {
    const ctx = document.getElementById('moodDistribution').getContext('2d');
    const moodCounts = {};
    entries.forEach(entry => {
        moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });
    const labels = Object.keys(moodCounts);
    const data = Object.values(moodCounts);
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Mood Distribution',
                data: data,
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function exportData(entries) {
    const dataStr = JSON.stringify(entries, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'wellness_data.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}
