import cv2
import numpy as np
from mtcnn import MTCNN

def detect_faces(image):
    detector = MTCNN()
    results = detector.detect_faces(image)
    return results

def draw_faces(image, results):
    for result in results:
        x, y, width, height = result['box']
        cv2.rectangle(image, (x, y), (x + width, y + height), (0, 255, 0), 2)
    return image

def main():
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        faces = detect_faces(frame)
        frame_with_faces = draw_faces(frame, faces)

        cv2.imshow('Face Detection', frame_with_faces)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
