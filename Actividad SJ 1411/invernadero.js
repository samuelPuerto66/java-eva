// samuel y jonathan
// Producto.js
class Producto {
constructor(Jona, Jona2, Jona3) {
this.nombre = Jona;
this.precio = Jona2;
this.cantidad = Jona3;
}

valorTotal() {
return this.precio * this.cantidad;
}

static categoriaBase() {
return "General";
}
}

class ProductoElectronico extends Producto {
constructor(Jona, Jona2, Jona3, Jona4) {
super(Jona, Jona2, Jona3);
this.garantiaMeses = Jona4;
this.categoria = "Electrónico";
}
}
class ProductoAlimenticio extends Producto {
constructor(Jona, Jona2, Jona3, Jona4) {
super(Jona, Jona2, Jona3);
this.fechaVencimiento = Jona4;
this.categoria = "Alimenticio";
}
}

class Inventario {
constructor() {
this.productos = [];
}

agregar(Jona) {
this.productos.push(Jona);
}

buscarPorCategoria(Jona) {
return this.productos.filter(
p => p.categoria === Jona
);
}
}