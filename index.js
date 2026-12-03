// API del examen ordinario - Infraestructura y Cómputo en la Nube
// Autor: Benjamín Ramírez Castro
const express = require('express');

const app = express();
app.use(express.json());

// Azure Web App le pasa el puerto por variable de entorno; usamos 8080 por defecto
const PORT = process.env.PORT || 8080;
const VERSION = '1.0.0';

let productos = [
  { id: 1, nombre: 'Laptop', precio: 15999 },
  { id: 2, nombre: 'Monitor 27"', precio: 4599 },
  { id: 3, nombre: 'Teclado mecánico', precio: 1299 }
];

// Raíz: sirve para ver rápido qué versión está desplegada
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API del ordinario de Infraestructura y Cómputo en la Nube',
    version: VERSION,
    autor: 'Benjamín Ramírez Castro',
    fecha: new Date().toISOString()
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: VERSION });
});

// Listar productos
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// Obtener un producto por id
app.get('/api/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === Number(req.params.id));
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(producto);
});

// Crear producto
app.post('/api/productos', (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'nombre y precio son obligatorios' });
  }
  const nuevo = { id: productos.length + 1, nombre, precio };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// ===================== CAMBIO PARA LA DEMO (paso 7) =====================
// 1) Cambia arriba: const VERSION = '2.0.0';
// 2) Descomenta este endpoint:
//
// app.get('/api/saludo', (req, res) => {
//   res.json({ saludo: '¡Hola desde Azure! Despliegue automático con GitHub Actions', version: VERSION });
// });
// ========================================================================

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API v${VERSION} escuchando en el puerto ${PORT}`);
});
