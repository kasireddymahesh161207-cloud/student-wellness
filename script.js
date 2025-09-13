document.getElementById('checkin-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const mood = document.getElementById('mood').value;
    const thoughts = document.getElementById('thoughts').value;
    const sentiment = analyzeSentiment(mood, thoughts);
    const entry = {
        date: new Date().toISOString().split('T')[0],
        mood: mood,
        sentiment: sentiment,
        thoughts: thoughts
    };
    saveEntry(entry);
    showRecommendations(mood);
    document.getElementById('recommendations').style.display = 'block';
    // Reset form
    this.reset();
});

document.getElementById('view-dashboard').addEventListener('click', function() {
    window.location.href = 'dashboard.html';
});

document.getElementById('view-resources').addEventListener('click', function() {
    window.location.href = 'resources.html';
});

function analyzeSentiment(mood, text) {
    let score = 0;
    const positiveWords = ['happy', 'good', 'great', 'excited', 'calm', 'love', 'joy'];
    const negativeWords = ['sad', 'bad', 'stressed', 'anxious', 'angry', 'hate', 'worried'];
    const words = text.toLowerCase().split(/\s+/);
    words.forEach(word => {
        if (positiveWords.includes(word)) score += 1;
        if (negativeWords.includes(word)) score -= 1;
    });
    // Adjust based on mood
    const moodScores = { happy: 2, calm: 1, excited: 1, sad: -2, anxious: -1, stressed: -1 };
    score += moodScores[mood] || 0;
    return score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';
}

function saveEntry(entry) {
    let entries = JSON.parse(localStorage.getItem('wellnessEntries')) || [];
    entries.push(entry);
    localStorage.setItem('wellnessEntries', JSON.stringify(entries));
}

function showRecommendations(mood) {
    const recommendations = {
        happy: "Keep up the positive energy! Try sharing your joy with others.",
        sad: "It's okay to feel sad. Consider talking to a friend or practicing deep breathing.",
        anxious: "Try mindfulness exercises or journaling to manage anxiety.",
        stressed: "Take a break and do something relaxing, like a walk or listening to music.",
        calm: "Maintain your calm by continuing healthy habits.",
        excited: "Channel your excitement into productive activities!"
    };
    document.getElementById('rec-text').textContent = recommendations[mood] || "Focus on self-care today.";
}
