// Personaliza aquí el contenido de la invitación. El panel también permite
// editar la configuración completa y guardarla en Supabase.
export const wedding = {
  names: 'Lucía & Mateo',
  shortNames: 'L & M',
  envelopeEnabled: false,
  date: '2027-09-18T12:00:00+02:00',
  dateLabel: '18 · SEPTIEMBRE · 2027',
  heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=88',
  heroImageAlt: 'Una pareja celebrando su boda bajo la luz del atardecer',
  openingQuote: 'Hay encuentros que cambian el rumbo de todos los días.',
  intro: 'Después de tantos capítulos compartidos, queremos celebrar el comienzo de uno nuevo rodeados de las personas que más queremos.',
  storyIntro: 'Lo que empezó con un café que se alargó hasta el atardecer se convirtió, sin darnos cuenta, en nuestro lugar favorito: estar juntos.',
  ceremony: {
    name: 'Finca La Estación',
    address: 'Camino de la Dehesa, 18 · 28223 Pozuelo de Alarcón, Madrid',
    time: '12:30',
    description: 'Una antigua finca entre olivos y jardines, donde celebraremos nuestra ceremonia al aire libre y compartiremos el resto del día.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85',
    map: 'https://maps.google.com/?q=Pozuelo+de+Alarcon+Madrid'
  },
  timeline: [
    { time: '12:00', title: 'Llegada', description: 'Una copa de bienvenida y tiempo para encontrarnos.', icon: 'sun' },
    { time: '12:30', title: 'Ceremonia', description: 'Nuestro sí, con vosotros muy cerquita.', icon: 'rings' },
    { time: '13:30', title: 'Cóctel', description: 'Un brindis entre jardines, música y buenos bocados.', icon: 'glass' },
    { time: '15:00', title: 'El banquete', description: 'Una mesa larga y muchas historias por contar.', icon: 'plate' },
    { time: '17:00', title: 'Brindis & sobremesa', description: 'Palabras bonitas, postre y ninguna prisa.', icon: 'sparkle' },
    { time: '18:00', title: 'Primer baile', description: 'Ese momento que llevamos tiempo imaginando.', icon: 'music' },
    { time: '18:30', title: 'Que siga la fiesta', description: 'La pista es vuestra. Nos vemos bailando.', icon: 'star' }
  ],
  story: [
    { date: 'MAYO · 2019', title: 'Un café cualquiera', text: 'Nos presentaron unos amigos. El café se enfrió; la conversación, no.', image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=82' },
    { date: 'AGOSTO · 2020', title: 'Nuestro primer viaje', text: 'Un mapa, una carretera y la certeza de que cualquier lugar era casa.', image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=82' },
    { date: 'DICIEMBRE · 2025', title: 'La pregunta', text: 'Al atardecer, entre risas y lágrimas, llegó nuestro sí más fácil.', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=82' }
  ],
  gallery: [
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85'
  ],
  dressCode: 'Cóctel · jardín',
  dressDescription: 'Nos encantará veros elegantes y cómodos para disfrutar de un día al aire libre. Para ellas, vestido midi o conjunto especial; para ellos, traje ligero. El suelo es de jardín: mejor dejar los tacones de aguja en casa.',
  colors: ['#9b9b78', '#d2bca4', '#eee7d9', '#b47769', '#737b66'],
  avoidColors: 'Si podéis, reservad el blanco y los tonos marfil para la novia.',
  giftMessage: 'Vuestra compañía es el mejor regalo. Si además queréis ayudarnos a llenar nuestra próxima aventura de recuerdos, aquí podéis hacerlo:',
  giftLink: '',
  iban: '',
  faq: [
    { question: '¿Dónde puedo aparcar?', answer: 'La finca dispone de aparcamiento gratuito dentro del recinto. Seguid las indicaciones al llegar.' },
    { question: '¿Hay transporte disponible?', answer: 'Estamos organizando un autobús desde el centro de Madrid. Indícanos si lo necesitas en el formulario RSVP y te enviaremos los horarios.' },
    { question: '¿A qué hora debo llegar?', answer: 'La ceremonia empieza a las 12:30. Os recomendamos llegar con 20 minutos de antelación para encontrar vuestro sitio con calma.' },
    { question: '¿Hay alojamiento cerca?', answer: 'Hay hoteles en Pozuelo y en el centro de Madrid. Si necesitas recomendaciones, escríbenos y te ayudamos encantados.' },
    { question: '¿Puedo acudir con niños?', answer: '¡Claro! Cuéntanos cuántos os acompañan y sus edades en el apartado de comentarios.' },
    { question: '¿Qué pasa si tengo alguna alergia?', answer: 'Indícalo en el formulario de confirmación. Compartiremos esta información de forma privada con el equipo de cocina.' },
    { question: '¿A quién puedo contactar si tengo dudas?', answer: 'Puedes escribir a nuestra persona de confianza, Mamen, en el teléfono que aparece al final de la invitación.' }
  ],
  contactName: 'Mamen · coordinación y diseño web',
  contactPhone: '',
  contactEmail: 'hola@nuestraboda.es',
  musicUrl: ''
};
