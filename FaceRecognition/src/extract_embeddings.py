import tensorflow as tf
import numpy as np
import cv2
import os

# Suppresses INFO and WARNING, but shows ERROR
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

# Disable eager execution to use TensorFlow 1.x style code
tf.compat.v1.disable_eager_execution()

# Paths
MODEL_PATH = f"C:\\MINE\\MP\\Models\\facenet\\20180402-114759.pb"
PROCESSED_DATA_DIR = f"C:\\MINE\\MP\\Data\\Local_processed"
EMBEDDINGS_DIR = f"C:\\MINE\\MP\\Data\\Embeddings"

# Create the embeddings directory if it doesn't exist
os.makedirs(EMBEDDINGS_DIR, exist_ok=True)

# Function to load the Facenet model in TensorFlow 2.x
def load_facenet_model(model_path):
    with tf.io.gfile.GFile(model_path, 'rb') as f:
        graph_def = tf.compat.v1.GraphDef()
        graph_def.ParseFromString(f.read())
    
    # Import the graph and return it
    with tf.compat.v1.Graph().as_default() as graph:
        tf.import_graph_def(graph_def, name='')
    return graph

# Load the model
facenet_graph = load_facenet_model(MODEL_PATH)

# Define input/output tensors in the graph
input_tensor = facenet_graph.get_tensor_by_name('input:0')  # Input image
embeddings_tensor = facenet_graph.get_tensor_by_name('embeddings:0')  # Output embeddings
phase_train_tensor = facenet_graph.get_tensor_by_name('phase_train:0')  # Train/test flag

# Preprocessing function to resize and normalize the face image
def preprocess_face(face_img):
    # Resize the face image to 160x160 as required by Facenet
    resized_face = cv2.resize(face_img, (160, 160))
    # Normalize pixel values between -1 and 1
    preprocessed_face = (resized_face - 127.5) / 127.5
    return preprocessed_face

# Function to extract embeddings from a face image
def get_face_embedding(face_img, session):
    # Preprocess the image
    preprocessed_face = preprocess_face(face_img)
    preprocessed_face = np.expand_dims(preprocessed_face, axis=0)  # Add batch dimension
    # Feed the image into the model and get the embedding
    embedding = session.run(embeddings_tensor, feed_dict={input_tensor: preprocessed_face, phase_train_tensor: False})
    return embedding

# Function to process images in a person's folder and save embeddings
def extract_and_save_embeddings(person_folder,person_name):
    embeddings = {}
    num_of_images = len(os.listdir(person_folder))
    image_num=1

    with tf.compat.v1.Session(graph=facenet_graph) as sess:
        for filename in os.listdir(person_folder):
            img_path = os.path.join(person_folder, filename)
            face_img = cv2.imread(img_path)

            if face_img is None:
                print(f"Could not read image {img_path}")
                continue
            # else:{
            #     print(f"getting embeddings from {image_num} of {num_of_images} images of {person_name}")
            # }
            # Get the embedding for the face image
            embedding = get_face_embedding(face_img, sess)
            embeddings[filename] = embedding
            #print(f"Got embedding for {image_num} of {num_of_images} images of {person_name}")

    # Save embeddings for this person
    #person_name = os.path.basename(person_folder)
    embeddings_file = os.path.join(EMBEDDINGS_DIR, f"{person_name}_embeddings.npy")
    np.save(embeddings_file, embeddings)
    print(f"Saved embeddings for {len(embeddings)} images in {person_name}'s folder")

def main():
    # Iterate over each person's folder in the processed data directory
    for person_folder in os.listdir(PROCESSED_DATA_DIR):
        person_name = person_folder
        full_person_folder = os.path.join(PROCESSED_DATA_DIR, person_folder)
        if os.path.isdir(full_person_folder):
            extract_and_save_embeddings(full_person_folder,person_name)

if __name__ == "__main__":
    main()