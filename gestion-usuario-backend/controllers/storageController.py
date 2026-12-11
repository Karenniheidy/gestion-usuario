
import os
import uuid
from werkzeug.utils import secure_filename
from supabase import create_client


class StorageController:
    BUCKET_NAME = os.getenv("SUPABASE_BUCKET", "fotosSENA")

    @staticmethod
    def getCliente():
        url = os.getenv("SUPABASE_URL")
        key = os.getenv("SUPABASE_KEY")

        if not url or not key:
            raise ValueError("Faltan SUPABASE_URL o SUPABASE_KEY en el .env")

        return create_client(url, key)

    @staticmethod
    def subirFotoUsuario(fileFoto, identificacion):
        # Sube la foto al bucket y devuelve su URL pública

        if not fileFoto or not fileFoto.filename:
            return None

        supabase = StorageController.getCliente()

        nombreSeguro = secure_filename(fileFoto.filename)
        extension = os.path.splitext(nombreSeguro)[1].lower()
        rutaEnBucket = identificacion + "_" + uuid.uuid4().hex[:8] + extension

        contenido = fileFoto.read()

        tipoContenido = fileFoto.mimetype
        if not tipoContenido:
            tipoContenido = "application/octet-stream"

        supabase.storage.from_(StorageController.BUCKET_NAME).upload(
            path=rutaEnBucket,
            file=contenido,
            file_options={"content-type": tipoContenido, "upsert": "true"}
        )

        urlPublica = supabase.storage.from_(StorageController.BUCKET_NAME).get_public_url(rutaEnBucket)

        return urlPublica
