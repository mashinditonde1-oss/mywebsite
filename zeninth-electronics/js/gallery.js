document.addEventListener('DOMContentLoaded', function() {
    // Initialize all product galleries on the page
    document.querySelectorAll('.product-gallery').forEach(initGallery);
});

function initGallery(gallery) {
    const mainImg = gallery.querySelector('.gallery-main');
    const images = mainImg.querySelectorAll('img');
    const thumbnails = gallery.querySelectorAll('.gallery-thumbnails img');
    const prevBtn = gallery.querySelector('.gallery-prev');
    const nextBtn = gallery.querySelector('.gallery-next');
    
    let currentIndex = 0;
    
    // Show first image by default
    if (images.length > 0) {
        images[0].classList.add('active');
        thumbnails[0].classList.add('active');
    }
    
    // Thumbnail click handler
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            // Update active states
            images[currentIndex].classList.remove('active');
            thumbnails[currentIndex].classList.remove('active');
            
            // Set new active image
            currentIndex = index;
            images[currentIndex].classList.add('active');
            thumbnails[currentIndex].classList.add('active');
        });
    });
    
    // Previous button click handler
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            images[currentIndex].classList.remove('active');
            thumbnails[currentIndex].classList.remove('active');
            
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            
            images[currentIndex].classList.add('active');
            thumbnails[currentIndex].classList.add('active');
        });
    }
    
    // Next button click handler
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            images[currentIndex].classList.remove('active');
            thumbnails[currentIndex].classList.remove('active');
            
            currentIndex = (currentIndex + 1) % images.length;
            
            images[currentIndex].classList.add('active');
            thumbnails[currentIndex].classList.add('active');
        });
    }
    
    // Touch support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    mainImg.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    mainImg.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    function handleSwipe() {
        const swipeThreshold = 50; // Minimum distance to trigger swipe
        
        if (touchStartX - touchEndX > swipeThreshold) {
            // Swipe left - go to next image
            if (nextBtn) nextBtn.click();
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Swipe right - go to previous image
            if (prevBtn) prevBtn.click();
        }
    }
}
