// Tipos y helpers mínimos
export const TipoUsuario = { COMPRADOR: "COMPRADOR", VENDEDOR: "VENDEDOR" };
export const EstadoPedido = {
    PENDIENTE : "PENDIENTE",
    CONFIRMADO: "CONFIRMADO",
    EN_PREPARACION: "EN_PREPARACION",
    ENVIADO: "ENVIADO",
    ENTREGADO: "ENTREGADO",
    CANCELADO: "CANCELADO"
};
export const Moneda = {
    PESO_ARG: "PESO_ARG",
    DOLAR_USA: "DOLAR_USA",
    REAL: "REAL",};

const calcTotal = (items) =>
  Number(
    items.reduce((acc, it) => acc + it.precioUnitario * it.cantidad, 0).toFixed(2)
  );

// Compradores
const compradores = [
  {
    id: "u-1001",
    nombre: "Catalina Pérez",
    email: "cata@example.com",
    tipo: TipoUsuario.COMPRADOR,
    numero: 1234567890,
  },
  {
    id: "u-1002",
    nombre: "Juan López",
    email: "juan@example.com",
    tipo: TipoUsuario.COMPRADOR,
    numero: 9876543210,
  },
];

const vendedores = [
  {
    id: "u-1003",
    nombre: "MaxiTech",
    email: "cata@example.com",
    tipo: TipoUsuario.VENDEDOR,
    numero: 1234567890,
  },
  {
    id: "u-1004",
    nombre: "CafeCorp",
    email: "cafeCorp@example.com",
    tipo: TipoUsuario.VENDEDOR,
    numero: 9876543210,
  },

    {
    id: "u-1005",
    nombre: "NikeStore",
    email: "nikeStore@example.com",
    tipo: TipoUsuario.VENDEDOR,
    numero: 9876543210,
  },

    {
    id: "u-1006",
    nombre: "campingPro",
    email: "campingPro@example.com",
    tipo: TipoUsuario.VENDEDOR,
    numero: 9876543210,
  },
];


// Pedidos mock
export const pedidosMock = [
  // 1
  (() => {
    const items = [
      { productoId: "p-001", nombre: "Auriculares BT", precioUnitario: 35999, cantidad: 1 },
      { productoId: "p-014", nombre: "Cable USB-C", precioUnitario: 3999, cantidad: 2 },
    ];
    return {
      comprador: compradores[0],
      id: "ped-0001",
      vendedor: vendedores[0],
      moneda: Moneda.PESO_ARG,
      direccionEntrega: {
        calle: "Av. Siempre Viva 742",
        ciudad: "CABA",
        provincia: "Buenos Aires",
        cp: "1405",
      },
      items,
      total: calcTotal(items), // campo calculado
      estado: EstadoPedido.CONFIRMADO,
      fechaCreacion: "2025-10-20T14:12:00Z",
      historialEstados: [
        { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-20T14:12:00Z" },
        { estado: EstadoPedido.CONFIRMADO, fecha: "2025-10-20T14:18:25Z" },
      ],
    };
  })(),

  // 2
  (() => {
    const items = [
      { productoId: "p-110", nombre: "Zapatillas Running", precioUnitario: 79999, cantidad: 1 },
      { productoId: "p-205", nombre: "Medias Deportivas", precioUnitario: 4999, cantidad: 3 },
    ];
    return {
      id: "ped-0002",
      vendedor: vendedores[2],
      comprador: compradores[0],
      moneda: Moneda.PESO_ARG,
      direccionEntrega: {
        calle: "San Martín 1234",
        ciudad: "Rosario",
        provincia: "Santa Fe",
        cp: "2000",
      },
      items,
      total: calcTotal(items),
      estado: EstadoPedido.ENVIADO,
      fechaCreacion: "2025-10-21T09:05:00Z",
      historialEstados: [
        { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-21T09:05:00Z" },
        { estado: EstadoPedido.CONFIRMADO, fecha: "2025-10-21T09:07:11Z" },
        { estado: EstadoPedido.ENVIADO, fecha: "2025-10-21T10:22:40Z" },
      ],
    };
  })(),

  // 3
  (() => {
    const items = [
      { productoId: "p-320", nombre: "Cafetera", precioUnitario: 129.9, cantidad: 1 },
      { productoId: "p-321", nombre: "Filtro Café x100", precioUnitario: 7.5, cantidad: 2 },
    ];
    return {
      comprador: compradores[1],
      id: "ped-0003",
      vendedor: vendedores[1],
      moneda: Moneda.DOLAR_USA,
      direccionEntrega: {
        calle: "Belgrano 555",
        ciudad: "Mendoza",
        provincia: "Mendoza",
        cp: "5500",
      },
      items,
      total: calcTotal(items),
      estado: EstadoPedido.ENTREGADO,
      fechaCreacion: "2025-10-19T18:40:00Z",
      historialEstados: [
        { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-19T18:40:00Z" },
        { estado: EstadoPedido.CONFIRMADO, fecha: "2025-10-19T18:45:15Z" },
        { estado: EstadoPedido.ENVIADO, fecha: "2025-10-20T08:10:00Z" },
        { estado: EstadoPedido.ENTREGADO, fecha: "2025-10-20T16:55:12Z" },
      ],
    };
  })(),

  // 4
  (() => {
    const items = [
      { productoId: "p-501", nombre: "Campera Impermeable", precioUnitario: 119999, cantidad: 1 },
    ];
    return {
      comprador: compradores[1],
      id: "ped-0004",
      vendedor: vendedores[3],
      moneda: Moneda.PESO_ARG,
      direccionEntrega: {
        calle: "Rivadavia 890",
        ciudad: "La Plata",
        provincia: "Buenos Aires",
        cp: "1900",
      },
      items,
      total: calcTotal(items),
      estado: EstadoPedido.CANCELADO,
      fechaCreacion: "2025-10-15T12:00:00Z",
      historialEstados: [
        { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-15T12:00:00Z" },
        { estado: EstadoPedido.CONFIRMADO, fecha: "2025-10-15T12:05:50Z" },
        { estado: EstadoPedido.CANCELADO, fecha: "2025-10-15T13:10:00Z" },
      ],
    };
  })(),

  // 5 cancelado
  (() => {
    const items = [
      { productoId: "p-701", nombre: "Lámpara LED", precioUnitario: 8999, cantidad: 2 },
    ];
    return {
      comprador: compradores[1],
      id: "ped-0005",
     vendedor: vendedores[0],
      moneda: Moneda.PESO_ARG,
      direccionEntrega: {
        calle: "Dorrego 220",
        ciudad: "Córdoba",
        provincia: "Córdoba",
        cp: "5000",
      },
      items,
      total: calcTotal(items),
      estado: EstadoPedido.PENDIENTE,
      fechaCreacion: "2025-10-22T20:41:00Z",
      historialEstados: [
        { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-22T20:41:00Z" },
      ],
    };
  })(),

  // 6
(() => {
  const items = [
    { productoId: "p-015", nombre: "Mouse Inalámbrico", precioUnitario: 12999, cantidad: 1 },
    { productoId: "p-016", nombre: "Teclado Mecánico", precioUnitario: 45999, cantidad: 1 },
    { productoId: "p-017", nombre: "Webcam HD", precioUnitario: 28999, cantidad: 1 },
  ];
  return {
    comprador: compradores[0],
    id: "ped-0006",
    vendedor: vendedores[0],
    moneda: Moneda.PESO_ARG,
    direccionEntrega: {
      calle: "Av. Siempre Viva 742",
      ciudad: "CABA",
      provincia: "Buenos Aires",
      cp: "1405",
    },
    items,
    total: calcTotal(items),
    estado: EstadoPedido.PENDIENTE,
    fechaCreacion: "2025-10-23T10:30:00Z",
    historialEstados: [
      { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-23T10:30:00Z" },
    ],
  };
})(),

// 7
(() => {
  const items = [
    { productoId: "p-111", nombre: "Remera Deportiva", precioUnitario: 15999, cantidad: 3 },
    { productoId: "p-112", nombre: "Short Running", precioUnitario: 12999, cantidad: 2 },
  ];
  return {
    comprador: compradores[0],
    id: "ped-0007",
    vendedor: vendedores[2],
    moneda: Moneda.PESO_ARG,
    direccionEntrega: {
      calle: "Av. Siempre Viva 742",
      ciudad: "CABA",
      provincia: "Buenos Aires",
      cp: "1405",
    },
    items,
    total: calcTotal(items),
    estado: EstadoPedido.CONFIRMADO,
    fechaCreacion: "2025-10-22T15:20:00Z",
    historialEstados: [
      { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-22T15:20:00Z" },
      { estado: EstadoPedido.CONFIRMADO, fecha: "2025-10-22T15:45:00Z" },
    ],
  };
})(),

// 8
(() => {
  const items = [
    { productoId: "p-322", nombre: "Café Colombiano 1kg", precioUnitario: 25.5, cantidad: 2 },
    { productoId: "p-323", nombre: "Molinillo Manual", precioUnitario: 35.9, cantidad: 1 },
  ];
  return {
    comprador: compradores[1],
    id: "ped-0008",
    vendedor: vendedores[1],
    moneda: Moneda.DOLAR_USA,
    direccionEntrega: {
      calle: "Belgrano 555",
      ciudad: "Mendoza",
      provincia: "Mendoza",
      cp: "5500",
    },
    items,
    total: calcTotal(items),
    estado: EstadoPedido.PENDIENTE,
    fechaCreacion: "2025-10-24T08:15:00Z",
    historialEstados: [
      { estado: EstadoPedido.PENDIENTE, fecha: "2025-10-24T08:15:00Z" },
    ],
  };
})(),

];
