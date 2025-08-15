import cv2
import time

# Start video capture (e.g., webcam)
url = 'http://192.168.235.99:8080/video'
cap = cv2.VideoCapture(url)  # Change '0' to the URL of your IP camera if needed

while True:
    start_time = time.time()
    ret, frame = cap.read()
    end_time = time.time()
    
    if not ret:
        break
    
    capture_time = end_time - start_time
    print(f"Frame capture time: {capture_time:.5f} seconds")
    
    # Show the frame (optional)
    cv2.imshow('Frame', frame)
    
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

# Release video capture and close windows
cap.release()
cv2.destroyAllWindows()
