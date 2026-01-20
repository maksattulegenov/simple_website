// Snow falling effect
function createSnowflake() {
    const snowContainer = document.querySelector('.snow-container');
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❄';
    
    // Random starting position
    snowflake.style.left = Math.random() * 100 + '%';
    
    // Random size
    const size = Math.random() * 0.8 + 0.5;
    snowflake.style.fontSize = size + 'em';
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;
    
    // Random animation duration (speed of falling)
    const duration = Math.random() * 5 + 5;
    snowflake.style.animationDuration = duration + 's';
    
    // Random delay
    snowflake.style.animationDelay = Math.random() * 2 + 's';
    
    snowContainer.appendChild(snowflake);
    
    // Remove snowflake after animation completes
    setTimeout(() => {
        snowflake.remove();
    }, (duration + 2) * 1000);
}

// Create snowflakes continuously
function startSnowfall() {
    setInterval(createSnowflake, 200);
}

// Start snowfall when page loads
window.addEventListener('load', () => {
    startSnowfall();
    
    // Create initial batch of snowflakes
    for (let i = 0; i < 30; i++) {
        setTimeout(createSnowflake, i * 100);
    }
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
