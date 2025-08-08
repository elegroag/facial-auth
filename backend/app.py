from flask import Flask, request, jsonify
from flask_cors import CORS
import face_recognition
import os
import uuid

app = Flask(__name__)
CORS(app)

USERS_FOLDER = 'users'
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': '¡Bienvenido a la API de autenticación facial!'})
    
# Cargar imágenes de usuarios registrados
def load_known_faces():
    known_encodings = []
    known_names = []
    
    for file in os.listdir(USERS_FOLDER):
        path = os.path.join(USERS_FOLDER, file)
        name = os.path.splitext(file)[0]
        image = face_recognition.load_image_file(path)
        encodings = face_recognition.face_encodings(image)
        if encodings:
            known_encodings.append(encodings[0])
            known_names.append(name)
    return known_encodings, known_names

@app.route('/api/authenticate', methods=['POST'])
def authenticate():
    if 'image' not in request.files:
        return jsonify({'success': False, 'message': 'No image provided'}), 400

    file = request.files['image']
    filename = f"{uuid.uuid4()}.jpg"
    path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(path)

    image = face_recognition.load_image_file(path)
    encodings = face_recognition.face_encodings(image)

    if not encodings:
        return jsonify({'success': False, 'message': 'No detectedo el rostro'}), 400

    input_encoding = encodings[0]
    known_encodings, known_names = load_known_faces()

    if not known_encodings:
        return jsonify({'success': False, 'message': 'No hay usuarios conocidos registrados'}), 400

    results = face_recognition.compare_faces(known_encodings, input_encoding)
    distances = face_recognition.face_distance(known_encodings, input_encoding)

    if True in results:
        best_index = distances.argmin()
        name = known_names[best_index]
        return jsonify({'success': True, 'user': name})
    else:
        return jsonify({'success': False, 'message': 'Rostro no reconocido'}), 401

if __name__ == '__main__':
    app.run(debug=True)
