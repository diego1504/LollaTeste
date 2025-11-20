document.addEventListener('DOMContentLoaded', () => {
    const cucumberBtn = document.getElementById('cucumber-btn');
    const modal = document.getElementById('cucumber-modal');
    const closeBtn = document.querySelector('.close-btn');

    cucumberBtn.addEventListener('click', () => {
        modal.classList.add('visible');
        // Optional: Play a sound if we had one
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('visible');
    });

    // Close modal if clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('visible');
        }
    });
});
