import cv2
import os
import time
import sys
# url=0
url = 'http://192.0.0.8:8080/video'

def create_folder(folder_name):
    if not os.path.exists(folder_name):
        os.makedirs(folder_name)

def capture_images(person_name, num_images=200):
    cap = cv2.VideoCapture(url)
    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    create_folder(f"C:\\MINE\\MP\\Data\\Local\\{person_name}")

    count = 0
    while count < num_images:
        ret, frame = cap.read()
        if not ret:
            break
        
        cv2.imshow('Capture Faces', frame)
        
        # Save frame as image
        img_path =f"C:\\MINE\\MP\\Data\\Local\\{person_name}\\{count}.jpg"
        cv2.imwrite(img_path, frame)
        
        count += 1
        time.sleep(0.25)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python capture_images.py <person_name>")
        sys.exit(1)
    
    person_name = sys.argv[1]
    capture_images(person_name)
