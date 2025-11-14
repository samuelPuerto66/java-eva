// samuel y jonathan
// Uso del sistema
const Jona = new Inventario();

// Agregar productos electrónicos
Jona.agregar(new ProductoElectronico("Laptop", 1200, 5, 24));
Jona.agregar(new ProductoElectronico("Mouse", 25, 20, 12));

// Agregar productos alimenticios
Jona.agregar(new ProductoAlimenticio("Leche", 3, 50, "2024-12-31"));
Jona.agregar(new ProductoAlimenticio("Pan", 2, 30, "2024-12-15"));

// Buscar por categoría
const Samu = Jona.buscarPorCategoria("Electrónico");
console.log("\n=== PRODUCTOS ELECTRÓNICOS ===");
Samu.forEach(p => {
console.log(`${p.nombre} - $${p.precio} - Stock: ${p.cantidad}`);
console.log(`Garantía: ${p.garantiaMeses} meses`);
console.log(`Valor total: $${p.valorTotal()}\n`);
});

// Calcular valor total del inventario
const Samu2 = Jona.productos.reduce(
(sum, p) => sum + p.valorTotal(), 0
);
console.log(`Valor total del inventario: $${Samu2}`);