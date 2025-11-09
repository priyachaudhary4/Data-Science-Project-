from flask import Flask, render_template, request
import os, json
from werkzeug.utils import secure_filename
from datetime import datetime

app = Flask(__name__)
UPLOAD_FOLDER = 'static/images'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
ALLOWED_EXTENSIONS = {'png','jpg','jpeg','gif'}

DB_FILE = 'database.json'
if not os.path.exists(DB_FILE):
    with open(DB_FILE,'w') as f:
        json.dump([], f)

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.',1)[1].lower() in ALLOWED_EXTENSIONS

@app.route("/", methods=["GET","POST"])
def index():
    with open(DB_FILE,'r') as f:
        pets = json.load(f)

    uploaded_file = None
    if request.method=="POST":
        file = request.files.get('file')
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
            uploaded_file = "images/" + filename

        pet_data = {
            "name": request.form.get("name"),
            "age": request.form.get("age"),
            "breed": request.form.get("breed"),
            "habits": request.form.get("habits"),
            "food": request.form.get("food"),
            "sleep": request.form.get("sleep"),
            "diseases": request.form.get("diseases"),
            "image": uploaded_file if uploaded_file else "images/default_pet.jpg",
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        pets.append(pet_data)
        with open(DB_FILE,'w') as f:
            json.dump(pets,f)

    return render_template("index.html", pets=pets)

if __name__=="__main__":
    app.run(debug=True)
