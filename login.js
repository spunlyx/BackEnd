// Usuario y contraseña válidos
const USER_VALIDO = "admin";
const PASS_VALIDA = "1234";

let intentos = 0;
const MAX_INTENTOS = 3;

while (intentos < MAX_INTENTOS) {
    let usuario = prompt("Ingresa tu usuario:");
    let clave = prompt("Ingresa tu contraseña:");

    if (usuario === USER_VALIDO && clave === PASS_VALIDA) {
        alert(" Acceso correcto. ¡Bienvenido!");
        break;
    } else {
        intentos++;
        alert(` Datos incorrectos. Intento ${intentos} de ${MAX_INTENTOS}`);
    }

    if (intentos === MAX_INTENTOS) {
        alert(" Usuario bloqueado por demasiados intentos fallidos.");
    }
}
