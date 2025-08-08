## 🔧 Instalación de dependencias en Fedora 42

Ejecuta en terminal:

```bash
pip install face_recognition opencv-python
```

Estas son necesarias para compilar `dlib` y manejar imágenes.

```bash
sudo dnf install cmake gcc-c++ make
sudo dnf install python3-devel
sudo dnf install blas-devel lapack-devel
sudo dnf install libX11-devel gtk3-devel
sudo dnf install openblas-devel
```

## 🔁 Estructura recomendada
Vamos a separar las rutas usando React Router:

```sh
css
Copiar
Editar
src/
├── App.jsx
├── pages/
│   ├── RegisterFace.jsx
│   └── WebcamAuth.jsx
```

## 📦 Instalación de `face_recognition`

Una vez instaladas las dependencias, haz:

```bash
pip install --upgrade pip setuptools wheel
pip install dlib
pip install face_recognition
```

### 💡 Resultado visual
```bash
python backend/app.py

# y en otro bash 
pnpm run dev
```
