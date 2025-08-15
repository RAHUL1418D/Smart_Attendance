import os
import cv2
import numpy as np
from PIL import Image, ImageFilter
import glob

def denoise_image(image):
    """
    Denoising using GaussianBlur
    """
    return cv2.GaussianBlur(image, (5, 5), 0)

def apply_clahe(image):
    """
    Apply CLAHE (Contrast Limited Adaptive Histogram Equalization) to improve contrast.
    """
    # Convert to grayscale for CLAHE
    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    
    # Create a CLAHE object with specific clipLimit and tileGridSize
    clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8, 8))
    
    # Apply CLAHE to the grayscale image
    clahe_image = clahe.apply(gray_image)
    
    # Convert back to BGR
    return cv2.cvtColor(clahe_image, cv2.COLOR_GRAY2BGR)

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

    # Apply CLAHE for contrast enhancement
    enhanced_image = apply_clahe(enhanced_image)
    
    # Apply sharpening
    enhanced_image = apply_sharpening(enhanced_image)
    
    # Normalize the image
    enhanced_image = normalize_image(enhanced_image)
    
    return enhanced_image

def process_and_save_images(input_folder, output_folder):
    """
    Traverse input_folder, enhance each image, and save it to output_folder.
    """
    # Ensure output directory exists
    if not os.path.exists(output_folder):
        os.makedirs(output_folder)

    # Use glob to find all images in subdirectories
    image_files = glob.glob(os.path.join(input_folder, '**', '*.*'), recursive=True)

    for image_file in image_files:
        # Check if the file is an image (you can adjust this based on your use case)
        if image_file.lower().endswith(('jpg', 'jpeg', 'png', 'bmp', 'tiff')):
            # Read the image
            image = cv2.imread(image_file)
            if image is None:
                continue  # Skip if the image cannot be read

            # Enhance the image
            enhanced_image = enhance_image(image)

            # Construct the output file path
            relative_path = os.path.relpath(image_file, input_folder)
            output_path = os.path.join(output_folder, relative_path)

            # Ensure output subdirectories exist
            os.makedirs(os.path.dirname(output_path), exist_ok=True)

            # Save the enhanced image
            cv2.imwrite(output_path, enhanced_image * 255.0)  # Convert back to [0, 255]

# Define input and output directories
input_folder = r"C:\MINE\MP\Data\Local"
output_folder = r"C:\MINE\MP\Data\Enhanced"

# Process and save the images
process_and_save_images(input_folder, output_folder)
