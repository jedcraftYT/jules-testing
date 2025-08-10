document.addEventListener('DOMContentLoaded', () => {
    const promptElement = document.getElementById('prompt');
    const diaryEntryElement = document.getElementById('diary-entry');

    const prompts = [
        "What was the best part of your day?",
        "What is something that made you laugh today?",
        "What are you grateful for today?",
        "Describe a challenge you faced today and how you handled it.",
        "What is something new you learned today?",
        "Who did you interact with today and what was it like?",
        "What is on your mind right now?",
        "What are your goals for tomorrow?",
        "Describe a moment of peace or quiet you had today.",
        "What is a simple pleasure you enjoyed today?",
        "If you could do one thing differently today, what would it be?",
        "What are you looking forward to this week?",
        "Write about a memory that came to you today.",
        "What is a fear you have, and how does it affect you?",
        "Describe the world around you right now, using all five senses.",
        "What is a skill you'd like to learn or improve?",
        "Write about a book, movie, or song that has been on your mind.",
        "What is a dream you've had recently?",
        "What does 'home' mean to you?",
        "If you could give your younger self one piece of advice, what would it be?",
        "What is a quality you admire in others?",
        "What is something that you are proud of?",
        "Describe a place where you feel completely at ease.",
        "What is a piece of advice you have received that has stuck with you?",
        "Write about a time you felt brave.",
        "What is your favorite thing about the current season?",
        "What is a habit you would like to cultivate?",
        "How do you practice self-care?",
        "What is a cause or issue you are passionate about?",
        "Write a letter to someone you miss."
    ];

    // Get a new prompt each day
    const getDailyPrompt = () => {
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
        return prompts[dayOfYear % prompts.length];
    };

    // Auto-save diary entry
    const saveEntry = () => {
        const entry = {
            date: new Date().toDateString(),
            text: diaryEntryElement.value
        };
        localStorage.setItem('diaryEntry', JSON.stringify(entry));
    };

    // Load diary entry
    const loadEntry = () => {
        const savedEntry = JSON.parse(localStorage.getItem('diaryEntry'));
        if (savedEntry && savedEntry.date === new Date().toDateString()) {
            diaryEntryElement.value = savedEntry.text;
        }
    };

    // Set the prompt for the day
    promptElement.textContent = getDailyPrompt();

    // Load the saved entry
    loadEntry();

    // Add event listener for auto-saving
    diaryEntryElement.addEventListener('input', saveEntry);
});
