class ErrorHandler {
    static logError(error, context) {
        console.error(`Error in ${context}:`, error);
        // Add your error reporting service here
    }

    static handleImageError(img) {
        this.logError(`Failed to load image: ${img.src}`, 'Image Loading');
        img.onerror = null;
        img.src = 'assets/img/fallback.jpg';
    }
}

export default ErrorHandler;
