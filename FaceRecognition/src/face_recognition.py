import os
import cv2
import numpy as np
import tensorflow as tf
from mtcnn import MTCNN
from sklearn.preprocessing import normalize
import warnings
from PIL import Image, ImageFilter
from scipy.spatial.distance import cosine
import time
from marker import update_student_attendance

# Create a named window with the name 'Face Recognition' and allow resizing
cv2.namedWindow('Face Recognition', cv2.WINDOW_NORMAL)

screen_width = 1152
screen_height = 648
cv2.resizeWindow('Face Recognition', screen_width, screen_height)

# Suppresses INFO and WARNING, but shows ERROR
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
warnings.filterwarnings('ignore', category=UserWarning, module='keras')

# Define paths
EMBEDDINGS_PATH = f"C:\\MINE\\MP\\Data\\Embeddings"
THRESHOLD = 0.25  # You can adjust this threshold based on accuracy needs
url = 0  # Webcam input

# Load the pretrained model
facenet_model_path = f"C:\\MINE\\MP\\Models\\facenet\\20180402-114759.pb"

# Load Facenet model (in TensorFlow 1.x graph mode)
def load_facenet_model(model_path):
    with tf.io.gfile.GFile(model_path, 'rb') as f:
        graph_def = tf.compat.v1.GraphDef()
        graph_def.ParseFromString(f.read())
        tf.compat.v1.import_graph_def(graph_def, name='')

    # Return the default graph
    graph = tf.compat.v1.get_default_graph()
    return graph

# Preprocess the face for Facenet
def preprocess_face(face):
    face = cv2.resize(face, (160, 160))  # Facenet expects 160x160 images
    face = face.astype('float32')
    mean, std = face.mean(), face.std()
    face = (face - mean) / std
    face = np.expand_dims(face, axis=0)  # Add batch dimension
    return face

# Apply image enhancement techniques: CLAHE, denoising, and sharpening
def enhance_image(image):
    """
    Apply simple image enhancement techniques like CLAHE (Adaptive Histogram Equalization),
    denoising, and sharpening.
    """
    # Convert image to grayscale for CLAHE
    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Apply CLAHE (Adaptive Histogram Equalization)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced_image = clahe.apply(gray_image)

    # Convert back to BGR color space
    enhanced_image = cv2.cvtColor(enhanced_image, cv2.COLOR_GRAY2BGR)

    # Denoising using GaussianBlur
    denoised_image = cv2.GaussianBlur(enhanced_image, (5, 5), 0)

    # Sharpening the image
    pil_image = Image.fromarray(denoised_image)
    sharpened_image = np.array(pil_image.filter(ImageFilter.SHARPEN))

    return sharpened_image

# Function to extract embeddings
def get_embedding(sess, input_tensor, embeddings_tensor, phase_train_tensor, face_pixels):
    preprocessed_face = preprocess_face(face_pixels)
    # Run the model to get embeddings
    feed_dict = {input_tensor: preprocessed_face, phase_train_tensor: False}  # Set phase_train to False
    embedding = sess.run(embeddings_tensor, feed_dict=feed_dict)
    return normalize(embedding)

# Function to detect and recognize faces
def detect_and_recognize_faces(image, detector, sess, input_tensor, embeddings_tensor, phase_train_tensor, saved_embeddings):
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)  # Convert BGR to RGB

    # Detect faces using MTCNN
    faces = detector.detect_faces(image_rgb)
    recognized_faces = []

    for face in faces:
        x, y, width, height = face['box'] 
        detected_face = image_rgb[y:y + height, x:x + width]

        # Get the embedding of the detected face
        embedding = get_embedding(sess, input_tensor, embeddings_tensor, phase_train_tensor, detected_face)

        # Compare embedding with saved embeddings
        distances = []
        for name, saved_embeddings_list in saved_embeddings.items():
            for saved_embedding in saved_embeddings_list:
                # Ensure both embeddings are 1-D (check if they are not already)
                embedding_1d = np.ravel(embedding)  # Convert to 1D array
                saved_embedding_1d = np.ravel(saved_embedding)  # Convert to 1D array
        
                # Check if they are 1-D arrays
                if embedding_1d.ndim != 1 or saved_embedding_1d.ndim != 1:
                    print(f"Error: One of the embeddings is not 1-dimensional!")
                    continue

                # Calculate cosine distance
                distance = cosine(embedding_1d, saved_embedding_1d)
                distances.append((name, distance))

        # Find the closest match
        name, min_distance = min(distances, key=lambda x: x[1])
        if min_distance < THRESHOLD:
            recognized_faces.append((name, face['box'], str(f"{((100-100*min_distance)):.2f}")))
        else:
            recognized_faces.append(("Unknown Face", face['box'], str(f"{(100 - 100 * min_distance):.2f}")))

    return recognized_faces

def main():
    # Load saved embeddings from .npy files
    saved_embeddings = {}
    for file in os.listdir(EMBEDDINGS_PATH):
        if file.endswith('_embeddings.npy'):
            person_name = file.split('_embeddings.npy')[0]
            # Load embeddings and convert to a list of NumPy arrays
            embeddings = np.load(os.path.join(EMBEDDINGS_PATH, file), allow_pickle=True).item()
            
            # Store all embeddings for the person (not just the first one)
            saved_embeddings[person_name] = [np.array(embed) for embed in embeddings.values()]

    # Load the Facenet model in a TensorFlow session
    facenet_graph = load_facenet_model(facenet_model_path)

    # Get input and output tensors
    input_tensor = facenet_graph.get_tensor_by_name('input:0')
    embeddings_tensor = facenet_graph.get_tensor_by_name('embeddings:0')
    phase_train_tensor = facenet_graph.get_tensor_by_name('phase_train:0')

    with tf.compat.v1.Session(graph=facenet_graph) as sess:
        # Start video capture (e.g., webcam)
        cap = cv2.VideoCapture(url)

        # Initialize MTCNN detector
        detector = MTCNN()

        recognized_faces_list = []
        last_added_time = time.time()

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            # Apply enhanced image
            enhanced_frame = enhance_image(frame)

            # Detect and recognize faces
            recognized_faces = detect_and_recognize_faces(enhanced_frame, detector, sess, input_tensor, embeddings_tensor, phase_train_tensor, saved_embeddings)

            # Draw bounding boxes and names
            for (name, (x, y, width, height), min_distance) in recognized_faces:
                cv2.rectangle(frame, (x, y), (x + width, y + height), (0, 255, 0), 2)
                if name != "Unknown Face":
                    if name not in recognized_faces_list:
                        recognized_faces_list.append(name)
                        last_added_time = time.time()
                        # print(recognized_faces_list)
                    cv2.putText(frame, f"{name}", (x, y - 40), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 0, 0), 2)
                    cv2.putText(frame, f"(Matches: {min_distance})%", (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
                else:
                    cv2.putText(frame, f"{name}", (x, y - 40), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 0, 0), 2)
            
            if time.time() - last_added_time >= 10:
                # print("Recognized Faces (no new additions for 10 seconds):")
                print(recognized_faces_list)
                last_added_time = time.time()
                update_student_attendance('output.xlsx', recognized_faces_list)
            # Show the frame with recognized faces
            cv2.imshow('Face Recognition', frame)

            # Break on 'q' key
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

        # Release video capture and close windows
        cap.release()
        cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
