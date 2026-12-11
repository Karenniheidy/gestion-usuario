import Swal from 'sweetalert2';

export function mostrarError(mensaje) {
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: mensaje,
    confirmButtonColor: '#007832',
  });
}

export function mostrarExito(titulo, mensaje) {
  return Swal.fire({
    icon: 'success',
    title: titulo,
    text: mensaje,
    confirmButtonColor: '#007832',
  });
}

export function mostrarCargando(titulo) {
  Swal.fire({
    title: titulo,
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
}

export function cerrarAlerta() {
  Swal.close();
}

export function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}
