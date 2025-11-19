import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import SweetAlert2 from 'sweetalert2';

const regex = document.getElementById('in_regex');
const cadena = document.getElementById('in_cadena');
const btn_probar = document.getElementById('btn_probar');
const out_resultado = document.getElementById('out_resultado');

btn_probar.addEventListener('click', () => {
    out_resultado.classList.remove('text-success', 'text-danger');
    try {
        const re = new RegExp(regex.value); 
        const str = cadena.value;        
        const coincidencias = str.match(re);
        const resultado = !!coincidencias;
        if (resultado) {
            out_resultado.textContent = '¡La cadena coincide con el patrón!';
            out_resultado.classList.add('text-success');
        } else {
            out_resultado.textContent = 'La cadena no coincide con el patrón.';
            out_resultado.classList.add('text-danger');
        }
    } catch (error) {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error en la expresión regular',
            text: error.message,
        });
    }
});