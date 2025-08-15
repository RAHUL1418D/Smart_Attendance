import os
import cv2
from matplotlib import pyplot as plt
from mtcnn import MTCNN

# Suppresses INFO and WARNING, but shows ERROR
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

# Define paths
DATA_DIR = f"C:\\MINE\\MP\\Data\\Local"
OUTPUT_DIR = f"C:\\MINE\\MP\\Data\\Local_processed"

# Create the output directory if it doesn't exist
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Initialize MTCNN detector
detector = MTCNN()

def detect_and_save_faces(person_folder):
    person_name = os.path.basename(person_folder)
    output_person_folder = os.path.join(OUTPUT_DIR, person_name)

    # Create a folder for detected faces of the person  
    os.makedirs(output_person_folder, exist_ok=True)

 
    for filename in os.listdir(person_folder):
        img_path = os.path.join(person_folder, filename) 
        # Read the image
        image = cv2.imread(img_path)
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        # Detect faces
        faces = detector.detect_faces(image_rgb)

        # Save each detected face
        for i, face in enumerate(faces):
            x, y, width, height = face['box']
            detected_face = image[y:y + height, x:x + width]
            face_filename = f"{os.path.splitext(filename)[0]}_face_{i}.jpg"
            cv2.imwrite(os.path.join(output_person_folder, face_filename), detected_face)

        print(f"Processed {filename}: Detected {len(faces)} face(s)")
    print(f"Completed {person_name}'s folder")

def main():
    # Iterate over each person's folder in the Local data directory
        for person_folder in os.listdir(DATA_DIR):
            full_person_folder = os.path.join(DATA_DIR, person_folder)
            if os.path.isdir(full_person_folder):
                detect_and_save_faces(full_person_folder)

if __name__ == "__main__":
    main()