import cv2
import numpy as np
from skimage import exposure
from PIL import Image, ImageFilter

def denoise_image(image):
    """
    Denoising using GaussianBlur
    """
    return cv2.GaussianBlur(image, (5, 5), 0)

def histogram_equalization(image):
    """
    Apply histogram equalization to improve contrast.
    """
    # Convert to grayscale for histogram equalization
    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    equalized_image = cv2.equalizeHist(gray_image)
    return cv2.cvtColor(equalized_image, cv2.COLOR_GRAY2BGR)

def normalize_image(image):
    """
    Normalize image using min-max normalization to [0, 1].
    """
    return np.float32(image) / 255.0

def apply_sharpening(image):
    """
    Apply sharpening filter using PIL.
    """
    pil_image = Image.fromarray(image)
    return np.array(pil_image.filter(ImageFilter.SHARPEN))

def enhance_image(image):
    """
    Apply all enhancement techniques in sequence.
    """
    # Denoise the image
    enhanced_image = denoise_image(image)

    # Apply histogram equalization
    enhanced_image = histogram_equalization(enhanced_image)
    
    # Apply sharpening
    enhanced_image = apply_sharpening(enhanced_image)
    
    # Normalize the image
    enhanced_image = normalize_image(enhanced_image)
    
    return enhanced_image

# Load your image (replace with the path to your image)
image = cv2.imread('image0 (5).jpg')

# Enhance the image
enhanced_image = enhance_image(image)

# Save or show the enhanced image
cv2.imwrite('enhanced_image.jpg', enhanced_image * 255)  # Scale back to [0,255] for saving
cv2.imshow('Enhanced Image', enhanced_image)
cv2.waitKey(0)
cv2.destroyAllWindows()
