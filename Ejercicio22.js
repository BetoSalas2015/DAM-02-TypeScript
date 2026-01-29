"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Notificacion {
    enviar(mensaje) {
        console.log(`Enviando notificación: ${mensaje}`);
    }
}
class NotificacionEmail extends Notificacion {
    enviar(mensaje) {
        console.log(`📧 Enviando email: ${mensaje}`);
    }
}
class NotificacionSMS extends Notificacion {
    enviar(mensaje) {
        console.log(`📱 Enviando SMS: ${mensaje}`);
    }
}
class NotificacionPush extends Notificacion {
    enviar(mensaje) {
        console.log(`🔔 Enviando notificación push: ${mensaje}`);
    }
}
function enviarNotificacion(notificacion, mensaje) {
    notificacion.enviar(mensaje);
}
enviarNotificacion(new NotificacionEmail(), "Bienvenido");
// Output: 📧 Enviando email: Bienvenido
enviarNotificacion(new NotificacionSMS(), "Código de verificación: 1234");
// Output: 📱 Enviando SMS: Código de verificación: 1234
enviarNotificacion(new NotificacionPush(), "Tienes un nuevo mensaje");
// Output: 🔔 Enviando notificación push: Tienes un nuevo mensaje
