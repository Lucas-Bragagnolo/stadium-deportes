import React from 'react';
import { useCarrito } from '../../context/CarritoContext';
import type { Producto } from '../../types/producto';

export const DebugCarrito: React.FC = () => {
  const { 
    items, 
    obtenerCantidadItems, 
    obtenerTotal,
    agregarAlCarrito 
  } = useCarrito();

  // Producto de prueba
  const productoTest: Producto = {
    id: "test-producto",
    sku: "TEST-001",
    nombre: "Producto de Prueba",
    descripcion: "Producto para probar el carrito",
    precio: 1000,
    stock: 10,
    estaActivo: true,
    destacado: false,
    deporte: "Test",
    imagenes: [],
    categorias: [],
    marca: { id: "test", nombre: "Test" },
    atributos: [],
    dimensiones: {
      peso: 0,
      alto: 0,
      ancho: 0,
      profundidad: 0
    },
    fechaDeCreacion: new Date(),
    fechaDeActualizacion: new Date()
  };

  const handleAgregarPrueba = () => {
    console.log('Agregando producto de prueba...');
    agregarAlCarrito(productoTest, undefined, 1);
  };

  return (
    <div className="fixed bottom-4 right-4 bg-yellow-100 border-2 border-yellow-400 p-4 rounded-lg shadow-lg z-50 max-w-xs">
      <h3 className="font-bold text-sm mb-2">Debug Carrito</h3>
      <div className="text-xs space-y-1 mb-3">
        <div>Items: {obtenerCantidadItems()}</div>
        <div>Total: ${obtenerTotal()}</div>
        <div>Items en estado:</div>
        <div className="bg-white p-2 rounded text-xs max-h-20 overflow-y-auto">
          {items.length === 0 ? 'Vacío' : JSON.stringify(items.map(i => ({ id: i.productoId, cantidad: i.cantidad })), null, 2)}
        </div>
      </div>
      <button 
        onClick={handleAgregarPrueba}
        className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600"
      >
        Agregar Producto Test
      </button>
    </div>
  );
};