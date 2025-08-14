document.addEventListener('DOMContentLoaded', () => {
    const greetButton = document.getElementById('greetButton');
    const title = document.querySelector('.title');
    const subtitle = document.querySelector('.subtitle');
    
    const greetings = [
        'Hello Yatris!',
        'Welcome Yatris!',
        'Hey Yatris!',
        'Namaste Yatris!',
        'Greetings Yatris!'
    ];
    
    const messages = [
        'Welcome to our amazing community',
        'Great to see you here!',
        'Ready for an adventure?',
        'Let\'s create something awesome!',
        'Together we can achieve more!'
    ];
    
    let currentIndex = 0;
    
    greetButton.addEventListener('click', () => {
        // Change greeting and message
        currentIndex = (currentIndex + 1) % greetings.length;
        
        // Add animation classes
        title.style.opacity = '0';
        subtitle.style.opacity = '0';
        
        setTimeout(() => {
            title.textContent = greetings[currentIndex];
            subtitle.textContent = messages[currentIndex];
            
            title.style.opacity = '1';
            subtitle.style.opacity = '1';
        }, 300);
        
        // Button animation
        greetButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            greetButton.style.transform = 'scale(1)';
        }, 150);
    });
});
