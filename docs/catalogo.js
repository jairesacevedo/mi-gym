// catalogo.js — El catálogo propio de ejercicios, según la "Guía Maestra de
// Entrenamiento y Equipamiento — Athletic Gym" (rutina Upper/Lower de 4 días con el
// equipo real del gimnasio, numerado como en el recorrido de fotos).
//
// IMPORTANTE: los NOMBRES de los ejercicios son los de Lyfta y deben quedarse así.
// El historial, los récords y el informe del sábado se enlazan por nombre: si cambias
// un nombre, ese ejercicio arranca de cero en la app.
//
// Campos de cada ejercicio:
//   tipo      'peso_reps' (peso+reps) · 'reps' (solo reps) · 'tiempo' (segundos)
//             · 'pliometria' (reps+altura cm)
//   series / reps   texto guía (reps es lo que usa la sugerencia de +2.5 kg: toma el tope)
//   descanso  en SEGUNDOS (lo usa el cronómetro). 2–3 min → 150 · 2 min → 120
//   equipo    máquina o zona del gimnasio (con su número del recorrido)
//   alt       alternativa si el equipo está ocupado
//   altEj     nombre del ejercicio alternativo (botón "Ocupada" en la sesión; lleva su
//             propio historial porque el peso cambia entre máquinas)
//   tip       consejo de ejecución para esa máquina (sale en la ficha de técnica)
//
// Cada sesión trae además:
//   dia            0=domingo … 6=sábado (la app sugiere la sesión del día)
//   calentamiento  lista de pasos (se marcan en la sesión)
//   enfriamiento   movilidad + equilibrio al final (se marcan en la sesión)
//   minCalentamiento / minEnfriamiento   minutos que propone la guía (editables al entrenar)

window.MIGYM_CATALOGO = {
  // Reglas de la guía. La app ya aplica la sobrecarga (+2.5 kg al tocar el tope del rango).
  reglas: {
    incrementoKg: 2.5,
    metaSemanal: 2,   // mínimo de entrenos para que una semana cuente en la racha

    descarga: 'Cada 5–6 semanas (o cuando el informe lo indique): una semana con −40% del peso.',
    consistencia: 'Si pierdes un día no se recupera al siguiente. Máximo 4 sesiones por semana.',
  },

  sesiones: [
    {
      id: 'upper_a',
      minCalentamiento: 7, minEnfriamiento: 10,
      nombre: 'Upper A — empuje',
      dia: 1, // lunes
      enfoque: 'Pecho, hombro, tríceps + core · ≈65 min',
      calentamiento: [
        'Cardio suave 3 min: caminadora (#9) o bicicleta reclinada (#5)',
        'Círculos de brazos adelante y atrás, 30 s cada uno',
        '10 flexiones (push-ups) sin peso',
        'Aproximación: 1–2 series con barra vacía y al 50% del peso de trabajo',
      ],
      ejercicios: [
        { nombre: 'Bench Press', grupo: 'Empuje', tipo: 'peso_reps', series: 4, reps: '6-8', descanso: 150,
          equipo: 'Rack / jaula Matrix (#24) con barra olímpica + banco multiángulo (#41) plano',
          alt: 'Multipower (#13)', altEj: 'Smith Bench Press',
          tip: 'Ajusta los soportes del rack a la altura de la parte alta del pecho para sacar y guardar la barra sin ponerte de puntillas.' },
        { nombre: 'Lever Seated Shoulder Press', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
          equipo: 'Press de hombro sentado Matrix (#46)',
          alt: 'Banco vertical 90° (#40) con mancuernas', altEj: 'Dumbbell Seated Shoulder Press',
          tip: 'Ajusta el asiento para que las asas arranquen a la altura de los hombros y mantén la cabeza pegada al respaldo.' },
        { nombre: 'Incline Bench Press', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 90,
          equipo: 'Banco olímpico de press inclinado Matrix (#42)',
          alt: 'Banco multiángulo (#41) a 30–45° con mancuernas', altEj: 'Dumbbell Incline Bench Press',
          tip: 'Ajusta la altura del asiento antes de acostarte para que la barra quede justo encima de tus ojos.' },
        { nombre: 'Lateral Raise', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
          equipo: 'Zona de mancuernas (#50), de pie o sentado en banco vertical (#40)',
          tip: 'Sentado en el banco vertical, espalda baja y glúteos contra el respaldo para no balancearte.' },
        { nombre: 'Triceps Pushdown', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
          equipo: 'Multi-polea (#48) en polea alta con barra corta recta o cuerda (#1 / #49)',
          alt: 'Press de tríceps sentado Matrix (#16)', altEj: 'Lever Triceps Dip',
          tip: 'Verifica que el mosquetón cierre por completo en el anillo central antes de empezar la serie.' },
        { nombre: 'Plancha', grupo: 'Core', tipo: 'tiempo', series: 3, reps: '30-60s', descanso: 60,
          equipo: 'Zona funcional (césped) o colchoneta' },
      ],
      enfriamiento: [
        'Estiramiento pectoral en marco o columna, 30 s × 2 por lado',
        'Estiramiento de tríceps por encima de la cabeza, 30 s por lado',
        'Rotación torácica 90/90, 8 reps por lado',
        'Equilibrio: apoyo a un pie con ojos abiertos, 30 s × 2 por pierna',
      ],
    },
    {
      id: 'lower_a',
      minCalentamiento: 7, minEnfriamiento: 10,
      nombre: 'Lower A — cuádriceps',
      dia: 2, // martes
      enfoque: 'Pierna frontal, gemelos + core · ≈65 min',
      calentamiento: [
        'Cardio suave 3 min: bicicleta reclinada (#5)',
        '15 sentadillas sin peso',
        'Zancadas dinámicas caminando, 10 pasos por pierna',
        'Aproximación: 1 serie en prensa al 50% del peso de trabajo',
      ],
      ejercicios: [
        { nombre: 'Sled 45° Leg Press', grupo: 'Piernas', tipo: 'peso_reps', series: 4, reps: '8-10', descanso: 150,
          equipo: 'Prensa inclinada 45° Matrix (#21)',
          alt: 'Prensa horizontal Matrix (#18)', altEj: 'Lever Seated Leg Press',
          tip: 'Espalda baja y glúteos pegados al respaldo. Libera los seguros laterales antes de bajar y asegúralos al terminar.' },
        { nombre: 'Dumbbell Goblet Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
          equipo: 'Zona de mancuernas (#50), mancuerna pesada al pecho' },
        { nombre: 'Lever Leg Extension', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 90,
          equipo: 'Extensión de piernas Matrix (#19)',
          tip: 'Ajusta el respaldo para que la parte de atrás de las rodillas quede al borde del asiento y el rodillo sobre los tobillos.' },
        { nombre: 'Sled Calf Press On Leg Press', grupo: 'Piernas', tipo: 'peso_reps', series: 4, reps: '12-15', descanso: 60,
          equipo: 'Prensa inclinada 45° Matrix (#21), puntas en el borde inferior' },
        { nombre: 'Elevación de piernas colgado', grupo: 'Core', tipo: 'reps', series: 3, reps: '8-12', descanso: 90,
          equipo: 'Estación funcional (#4) o barra alta de la torre de dominadas (#12)' },
      ],
      enfriamiento: [
        'Sentadilla profunda sostenida, 60 s × 2',
        'Estiramiento de cuádriceps de pie, 30 s por pierna',
        'Estiramiento de glúteo / piriforme, 30 s por lado',
        'Equilibrio: sentadilla búlgara sin peso, lenta, 3 × 5 por pierna',
      ],
    },
    {
      id: 'upper_b',
      minCalentamiento: 7, minEnfriamiento: 10,
      nombre: 'Upper B — tirón',
      dia: 4, // jueves
      enfoque: 'Espalda, bíceps + core · ≈65 min',
      calentamiento: [
        'Cardio suave 3 min: caminadora (#9)',
        '10 dislocaciones de hombro',
        '5 dominadas asistidas (#12) con asistencia alta',
        'Aproximación: 1 serie de remo al 50% del peso de trabajo',
      ],
      ejercicios: [
        { nombre: 'Assisted Pull-up', grupo: 'Tirón', tipo: 'peso_reps', series: 4, reps: '6-8', descanso: 150,
          equipo: 'Torre de dominadas y fondos asistidos (#12), con la menor asistencia posible',
          tip: 'En esta máquina más peso significa MÁS ayuda. Anota el peso de asistencia y busca bajarlo con el tiempo.' },
        { nombre: 'One Arm Bent-over Row', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '8-10 c/brazo', descanso: 90,
          equipo: 'Zona de mancuernas (#50), rodilla y mano apoyadas en banco multiángulo (#41) plano' },
        { nombre: 'Bar Lateral Pulldown', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 90,
          equipo: 'Multi-polea (#48) en polea alta con barra larga curva (#1 / #49)',
          alt: 'Jalón convergente Matrix (#14)', altEj: 'Lever Front Pulldown',
          tip: 'Agarre ancho con la barra larga curva. Lleva los codos hacia abajo y atrás sacando el pecho.' },
        { nombre: 'Low Seated Row', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 90,
          equipo: 'Multi-polea (#48) en polea baja',
          alt: 'Remo sentado con apoyo al pecho Matrix (#15)', altEj: 'Lever Seated Row',
          tip: 'Pecho erguido y espalda neutra; no te inclines en exceso hacia atrás.' },
        { nombre: 'Preacher Curl', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
          equipo: 'Curl predicador Matrix (#44)',
          alt: 'Banco Scott (#26) con barra Z (#23)', altEj: 'EZ Bar Preacher Curl',
          tip: 'Alinea los codos con el eje amarillo de rotación y no despegues los brazos de la almohadilla.' },
        { nombre: 'Rueda abdominal desde rodillas', grupo: 'Core', tipo: 'reps', series: 3, reps: '5-10', descanso: 90,
          equipo: 'Zona funcional (césped), desde rodillas',
          alt: 'Banco declinado (#7) o máquina de abdomen (#11)', altEj: 'Decline Crunch' },
      ],
      enfriamiento: [
        'Postura del niño con rotación torácica, 30 s por lado',
        'Colgarse pasivo de la barra (#4 o #12), 20 s × 2',
        'Movilidad de muñecas, rotaciones suaves 30 s',
        'Equilibrio: apoyo a un pie con OJOS CERRADOS, 20 s × 2 por pierna',
      ],
    },
    {
      id: 'lower_b',
      minCalentamiento: 7, minEnfriamiento: 10,
      nombre: 'Lower B — cadena posterior',
      dia: 5, // viernes
      enfoque: 'Isquios, glúteos, gemelos + core · ≈65 min',
      calentamiento: [
        'Cardio suave 3 min: bicicleta reclinada (#5)',
        'Balanceo de piernas frontal y lateral, 10 de cada uno',
        '15 hip thrust sin peso',
        'Aproximación: 1 serie de peso muerto con barra vacía + 1 al 50%',
      ],
      ejercicios: [
        { nombre: 'Straight Leg Deadlift', grupo: 'Piernas', tipo: 'peso_reps', series: 4, reps: '6-8', descanso: 150,
          equipo: 'Rack libre Matrix (#24) con barra olímpica',
          alt: 'Barras rectas pre-cargadas (#22) o mancuernas', altEj: 'Dumbbell Romanian Deadlift' },
        { nombre: 'Hip Thrust', grupo: 'Piernas', tipo: 'peso_reps', series: 4, reps: '8-10', descanso: 120,
          equipo: 'Máquina de hip thrust Matrix (#25)',
          alt: 'Multipower (#13)', altEj: 'Smith Hip Thrust',
          tip: 'Almohadilla sobre el pliegue de la cadera, base de los omóplatos en el respaldo y mirada al frente al subir.' },
        { nombre: 'Lever Lying Leg Curl', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 90,
          equipo: 'Curl femoral tumbado Matrix (#17)',
          tip: 'Alinea las rodillas con el eje amarillo y no despegues la cadera del banco al subir.' },
        { nombre: 'Sled Calf Press', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '15-20', descanso: 60,
          equipo: 'Prensa inclinada 45° Matrix (#21), reps altas',
          alt: 'Prensa horizontal Matrix (#18)', altEj: 'Calf Press On Seated Leg Press' },
        { nombre: 'Plancha lateral', grupo: 'Core', tipo: 'tiempo', series: 3, reps: '20-40s c/lado', descanso: 60,
          equipo: 'Zona funcional (césped)',
          alt: 'Flexiones laterales en banco de hiperextensiones 45° (#6)', altEj: 'Side Bend 45°' },
        { nombre: 'Elevación de piernas colgado', grupo: 'Core', tipo: 'reps', series: 3, reps: '8-12', descanso: 90,
          equipo: 'Estación funcional (#4) o torre de dominadas (#12)' },
      ],
      enfriamiento: [
        'Estiramiento de flexor de cadera en zancada, 30 s por lado',
        'Estiramiento de isquiotibiales tumbado, 30 s por pierna',
        'Postura del niño, 60 s',
        'Equilibrio: peso muerto a una pierna sin carga, 3 × 5 por pierna',
      ],
    },
    {
      id: 'libre',
      nombre: 'Libre / otro',
      ejercicios: [], // se elige ejercicio a mano desde el catálogo completo
    },
  ],

  // Banco extra con el resto del equipo del gimnasio, para "Libre", "+ Añadir ejercicio"
  // y el editor de rutinas. La pliometría salió de las sesiones fijas (la guía no la
  // incluye) pero sigue aquí, con su historial intacto.
  extras: [
    // Empuje
    { nombre: 'Lever Chest Press', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '8-12', descanso: 90,
      equipo: 'Press de pecho sentado Matrix (#45)',
      tip: 'Asas a la altura de la mitad del pecho y omóplatos retraídos al empujar.' },
    { nombre: 'Pec Deck Fly', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Pec deck / deltoides posterior Matrix (#47)',
      tip: 'Cambia la posición de los brazos con los pines amarillos según trabajes pecho o espalda.' },
    { nombre: 'Dumbbell Incline Bench Press', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 90,
      equipo: 'Banco multiángulo (#41) a 30–45° + mancuernas (#50)' },
    { nombre: 'Dumbbell Seated Shoulder Press', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
      equipo: 'Banco vertical 90° (#40) + mancuernas (#50)' },
    { nombre: 'Lever Triceps Dip', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
      equipo: 'Press de tríceps sentado Matrix (#16)',
      tip: 'Espalda pegada al respaldo y codos apuntando hacia atrás, sin abrirlos.' },
    { nombre: 'Assisted Dip', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '6-10', descanso: 90,
      equipo: 'Torre de dominadas y fondos asistidos (#12)',
      tip: 'Más peso en la torre significa más ayuda.' },
    { nombre: 'EZ Bar Skull Crusher', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
      equipo: 'Barra Z pre-cargada (#23) + banco plano (#41)' },
    { nombre: 'Cable Crossover', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Multi-polea (#48)' },
    { nombre: 'Decline Bench Press', grupo: 'Empuje', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 90,
      equipo: 'Banco olímpico declinado Matrix (#43)',
      tip: 'Asegura las piernas en los rodillos antes de desenganchar y baja la barra a la parte baja del esternón.' },

    { nombre: 'Smith Bench Press', grupo: 'Empuje', tipo: 'peso_reps', series: 4, reps: '6-8', descanso: 150,
      equipo: 'Multipower (#13) + banco multiángulo (#41) plano' },

    // Tirón
    { nombre: 'EZ Bar Preacher Curl', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
      equipo: 'Banco Scott (#26) con barra Z (#23)',
      tip: 'Brazos firmes en la almohadilla sin despegar las axilas; no bloquees los codos al bajar.' },
    { nombre: 'Lever Front Pulldown', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 90,
      equipo: 'Jalón al pecho convergente Matrix (#14)' },
    { nombre: 'Lever Seated Row', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 90,
      equipo: 'Remo sentado con apoyo al pecho Matrix (#15)',
      tip: 'Ajusta la almohadilla para alcanzar las asas sin encorvarte y junta las escápulas al jalar.' },
    { nombre: 'Rear Delt Fly Machine', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Pec deck Matrix (#47) mirando al respaldo' },
    { nombre: 'Cable Face Pull', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Multi-polea (#48) en polea alta con cuerda' },
    { nombre: 'EZ Bar Curl', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
      equipo: 'Barra Z pre-cargada (#23)' },
    { nombre: 'Barbell Curl', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
      equipo: 'Barra recta pre-cargada (#22)',
      tip: 'Agarre al ancho de hombros y sin balancear el torso.' },
    { nombre: 'Dumbbell Curl', grupo: 'Tirón', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 60,
      equipo: 'Zona de mancuernas (#50)' },
    { nombre: 'Rope Climb', grupo: 'Tirón', tipo: 'reps', series: 3, reps: '1-3', descanso: 120,
      equipo: 'Cuerda de trepa (#3)',
      tip: 'Usa la llave de pie para impulsarte con las piernas y no agotar solo los brazos.' },

    // Piernas
    { nombre: 'Lever Seated Leg Press', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '10-12', descanso: 120,
      equipo: 'Prensa horizontal Matrix (#18)',
      tip: 'Pies arriba = glúteo/isquios; pies abajo = cuádriceps. Nunca bloquees las rodillas.' },
    { nombre: 'Hack Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
      equipo: 'Sentadilla hack 45° (#30)',
      tip: 'Espalda y cabeza apoyadas; que las rodillas no se metan hacia adentro.' },
    { nombre: 'Pendulum Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
      equipo: 'Sentadilla péndulo / V-Squat (#27)' },
    { nombre: 'Reverse Hack Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
      equipo: 'Sentadilla hack invertida / Super Squat (#28)' },
    { nombre: 'Smith Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
      equipo: 'Multipower (#13)',
      tip: 'Adelanta un poco los pies para mantener la espalda neutra.' },
    { nombre: 'Barbell Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 4, reps: '6-8', descanso: 150,
      equipo: 'Rack / jaula Matrix (#24)' },
    { nombre: 'Dumbbell Romanian Deadlift', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10', descanso: 120,
      equipo: 'Zona de mancuernas (#50)' },
    { nombre: 'Dumbbell Bulgarian Split Squat', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '8-10 c/pierna', descanso: 90,
      equipo: 'Mancuernas (#50), pie de atrás en la plataforma (#4) o banco' },
    { nombre: 'Dumbbell Walking Lunge', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '10 c/pierna', descanso: 90,
      equipo: 'Zona de mancuernas (#50)' },
    { nombre: 'Step-up', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '10 c/pierna', descanso: 90,
      equipo: 'Step aeróbico (#1) o plataforma (#4)' },
    { nombre: 'Smith Hip Thrust', grupo: 'Piernas', tipo: 'peso_reps', series: 4, reps: '8-10', descanso: 120,
      equipo: 'Multipower (#13) + banco' },
    { nombre: 'Calf Press On Seated Leg Press', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '15-20', descanso: 60,
      equipo: 'Prensa horizontal Matrix (#18), puntas en el borde inferior' },
    { nombre: 'Hip Abduction Machine', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Abducción / aducción Matrix (#20)',
      tip: 'Sin rebotar al final; inclina un poco el torso adelante para activar más glúteo.' },
    { nombre: 'Hip Adduction Machine', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Abducción / aducción Matrix (#20)' },
    { nombre: 'Back Extension 45°', grupo: 'Piernas', tipo: 'reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Banco de hiperextensiones 45° Matrix (#6)',
      tip: 'Almohadillas justo debajo de la cadera para doblar el tronco sin redondear la espalda baja.' },
    { nombre: 'Lever Back Extension', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Extensión lumbar (#10)',
      tip: 'Rodillo a la altura de los omóplatos y movimiento lento, sin tirones.' },
    { nombre: 'Cable Glute Kickback', grupo: 'Piernas', tipo: 'peso_reps', series: 3, reps: '12-15 c/pierna', descanso: 60,
      equipo: 'Multi-polea (#48) en polea baja' },

    // Core
    { nombre: 'Lever Seated Crunch', grupo: 'Core', tipo: 'peso_reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Abdomen sentado (#11)',
      tip: 'Lleva las costillas hacia la pelvis; no tires de las asas solo con los brazos.' },
    { nombre: 'Decline Crunch', grupo: 'Core', tipo: 'reps', series: 3, reps: '12-15', descanso: 60,
      equipo: 'Banco declinado Matrix (#7)',
      tip: 'Barbilla separada del pecho; no subas tirando del cuello.' },
    { nombre: 'Side Bend 45°', grupo: 'Core', tipo: 'reps', series: 3, reps: '12-15 c/lado', descanso: 60,
      equipo: 'Banco de hiperextensiones 45° Matrix (#6), de lado' },
    { nombre: 'Russian Twist', grupo: 'Core', tipo: 'reps', series: 3, reps: '20', descanso: 60,
      equipo: 'Balón medicinal (#2)' },
    { nombre: 'Battle Rope', grupo: 'Core', tipo: 'tiempo', series: 4, reps: '20-30s', descanso: 60,
      equipo: 'Cuerda de batalla (#2)',
      tip: 'Sentadilla parcial y abdomen firme para proteger la lumbar.' },

    // Pliometría (antes en Lower A/B)
    { nombre: 'Box Jump',      grupo: 'Pliometría', tipo: 'pliometria', series: 4, reps: '3-5', descanso: 120,
      equipo: 'Estación funcional (#4) o step (#1)',
      tip: 'Aterriza suave con toda la planta del pie sobre las bandas antideslizantes.' },
    { nombre: 'Jump Squat',    grupo: 'Pliometría', tipo: 'pliometria', series: 3, reps: '5', descanso: 120 },
    { nombre: 'Broad Jump',    grupo: 'Pliometría', tipo: 'pliometria', series: 3, reps: '3', descanso: 120 },
    { nombre: 'Lateral Bound', grupo: 'Pliometría', tipo: 'pliometria', series: 3, reps: '4', descanso: 90 },
    { nombre: 'Pogo Hops',     grupo: 'Pliometría', tipo: 'pliometria', series: 3, reps: '10', descanso: 90 },
    { nombre: 'Tuck Jump',     grupo: 'Pliometría', tipo: 'pliometria', series: 3, reps: '5', descanso: 90 },
    { nombre: 'Medicine Ball Slam', grupo: 'Pliometría', tipo: 'reps', series: 3, reps: '8-10', descanso: 90,
      equipo: 'Balón medicinal (#2)' },
  ],
};
