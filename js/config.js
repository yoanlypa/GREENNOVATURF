// Datos del negocio. Cambia aquí el nombre, el teléfono, los precios y el horario: la web se actualiza sola.
window.SITE = {
  brand: 'Greennova Turf',
  phone: '(555) 555-0142',
  email: 'hello@example.com',

  // Precio instalado por pie cuadrado para cada altura: 2", 1¾", 1½" y 1¼"
  grass: [15, 14, 12, 11],
  // Quitar el césped natural, por pie cuadrado
  removal: 1.5,
  // Trabajo mínimo
  minimum: 2500,
  // El rango que ve el cliente: un 8 % por debajo y un 10 % por encima del cálculo
  range: [0.92, 1.1],

  // Días de visita que se ofrecen (0 = domingo … 6 = sábado) y cuántos se muestran
  visitDays: [1, 2, 3, 4, 5],
  daysShown: 6,
  // Festivos sin visitas, en formato mes-día
  closed: ['1-1', '7-4', '12-25']
};
