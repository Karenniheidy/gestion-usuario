
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from database import db
from flask_jwt_extended import JWTManager
from urllib.parse import quote_plus
import os

load_dotenv()

api = Flask(__name__)

api.config['UPLOAD_FOLDER'] = './static/fotos/'

CORS(api, resources={
    r"/static/*": {"origins": "*"},
    r"/api/*": {"origins": "*"}
})

# Conexión: Supabase (postgres) o MySQL local, según DB_ENGINE en el .env
motor = os.getenv("DB_ENGINE", "postgres")

if motor == "mysql":
    usuarioBD = quote_plus(os.getenv("MYSQL_USER", "root"))
    passwordBD = quote_plus(os.getenv("MYSQL_PASSWORD", ""))
    hostBD = os.getenv("MYSQL_HOST", "127.0.0.1")
    puertoBD = os.getenv("MYSQL_PORT", "3306")
    nombreBD = os.getenv("MYSQL_DB", "gestion_usuarios")
    api.config['SQLALCHEMY_DATABASE_URI'] = f"mysql+pymysql://{usuarioBD}:{passwordBD}@{hostBD}:{puertoBD}/{nombreBD}?charset=utf8mb4"
else:
    usuarioBD = quote_plus(os.getenv("DB_USER", ""))
    passwordBD = quote_plus(os.getenv("DB_PASSWORD", ""))
    hostBD = os.getenv("DB_HOST", "")
    puertoBD = os.getenv("DB_PORT", "5432")
    nombreBD = os.getenv("DB_NAME", "postgres")
    api.config['SQLALCHEMY_DATABASE_URI'] = f"postgresql+psycopg2://{usuarioBD}:{passwordBD}@{hostBD}:{puertoBD}/{nombreBD}"

api.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(api)

api.config['JWT_SECRET_KEY'] = os.getenv("JWT_SECRET_KEY")
jwt = JWTManager(api)

# Importar modelos
from models import personaModel, usuarioModel

# Registrar rutas
from routers.usuarioRouter import usuarioRuta

api.register_blueprint(usuarioRuta)

# Crea las tablas que falten (no toca las que ya existen)
with api.app_context():
    db.create_all()


@api.route('/')
def inicio_api():
    return "API Flask funcionando correctamente"


if __name__ == '__main__':
    api.run(port=5000, debug=True)
