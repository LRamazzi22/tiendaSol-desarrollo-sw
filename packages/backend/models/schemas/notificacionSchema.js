import mongoose from "mongoose";

const notificacionSchema = new mongoose.Schema({
    usuarioDestino: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    titulo: {
        type: String,
        required: true,
        trim: true
    },
    mensaje: {
        type: String,
        required: true,
        trim: true
    },
    fechaAlta: {
        type: Date,
        default: Date.now
    },
    leida: {
        type: Boolean,
        default: false
    },
    fechaLeida: {
        type: Date
    }
}, {
    timestamps: true,
    collection: "notificaciones"
});

notificacionSchema.virtual('tiempo').get(function() {
  const tiempoTranscurrido = Math.floor((Date.now() - this.fechaAlta)/3600000);// es el tiempo en horas
  const dias = Math.floor(tiempoTranscurrido / 24)
  const horas = tiempoTranscurrido % 24
  const minutos = tiempoTranscurrido / 60
  let tiempoTot = ""
  if(dias > 0)
    tiempoTot= tiempoTot + dias + "d "
  if (horas > 0) 
    tiempoTot= tiempoTot + horas + "h"
  if (dias < 0)
    tiempoTot= tiempoTot + minutos + "h"
  return tiempoTot
});

notificacionSchema.set('toJSON', { virtuals: true });
notificacionSchema.set('toObject', { virtuals: true });

export const NotificacionModel = mongoose.model("Notificacion", notificacionSchema);