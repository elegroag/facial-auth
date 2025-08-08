from flask import Flask, request, jsonify
from flask_cors import CORS
import face_recognition
import os
import uuid

app = Flask(__name__)
CORS(app)

USERS_FOLDER = 'users'
UPLOAD_FOLDER = 'uploads'
TOLERANCE = 0.45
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


@app.route('/api/register', methods=['POST'])
def register():
    if 'image' not in request.files or 'name' not in request.form:
        return jsonify({'success': False, 'message': 'Image and name are required'}), 400

    name = request.form['name'].strip().lower().replace(" ", "_")
    image_file = request.files['image']

    # Validar que haya un rostro en la imagen
    image = face_recognition.load_image_file(image_file)
    encodings = face_recognition.face_encodings(image)

    if not encodings:
        return jsonify({'success': False, 'message': 'No face detected'}), 400

    # Guardar imagen con el nombre del usuario
    save_path = os.path.join(USERS_FOLDER, f"{name}.jpg")
    image_file.stream.seek(0)  # Volver al inicio del stream
    with open(save_path, 'wb') as f:
        f.write(image_file.read())

    return jsonify({'success': True, 'message': f'User {name} registered'})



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
        return jsonify({'success': False, 'message': 'No face detected'}), 400

    input_encoding = encodings[0]
    known_encodings, known_names = load_known_faces()

    if not known_encodings:
        return jsonify({'success': False, 'message': 'No known users registered'}), 400

    distances = face_recognition.face_distance(known_encodings, input_encoding)

    # Filtrar los que están dentro del umbral
    matches = [(i, d) for i, d in enumerate(distances) if d <= TOLERANCE]

    if matches:
        # Elegir el match con menor distancia
        best_match_index, best_distance = sorted(matches, key=lambda x: x[1])[0]
        name = known_names[best_match_index]
        return jsonify({
            'success': True,
            'user': name,
            'distance': float(best_distance)
        })
    else:
        return jsonify({'success': False, 'message': 'Face not recognized (distance too high)'})


if __name__ == '__main__':
    app.run(debug=True)
