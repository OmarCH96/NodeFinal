/**
 * EJERCICIO GUIADO: Sistema de productos
 * Completa las partes indicadas con // TODO
 */

// ============================================
// PASO 1: Define los datos del producto
// ============================================

// TODO: Crea una constante llamada 'product' con estos datos:
// - name: "Laptop Dell XPS 15"
// - price: 1299.99
// - stock: 15
// - isAvailable: true
// - category: "Electrónica"

const product = {
  name: "Laptop Dell XPS 15",
  price: 1299.99,
  stock: 15,
  isAvailable: true,
  category: "Electrónica"
};

console.log("📦 Producto:", product);

// ============================================
// PASO 2: Validaciones de negocio
// ============================================

// TODO: Crea validaciones booleanas:
// - hasStock: verifica si stock es mayor que 0
// - isPriceValid: verifica si price es mayor que 0
// - canBeSold: debe ser isAvailable Y hasStock

const hasStock = product.stock > 0;
const isPriceValid = product.price > 0;
const canBeSold = product.isAvailable && hasStock;

console.log("\n🔍 Validaciones:");
console.log("Tiene stock:", hasStock);
console.log("Precio válido:", isPriceValid);
console.log("Se puede vender:", canBeSold);

// ============================================
// PASO 3: Simulación de compra
// ============================================

// TODO: Define la cantidad a comprar
const quantityToBuy = 3;

// TODO: Calcula el total (price * quantityToBuy)
const totalAmount = product.price * quantityToBuy;

// TODO: Calcula el nuevo stock (stock - quantityToBuy)
const newStock = product.stock - quantityToBuy;

console.log("\n🛒 Operación de compra:");
console.log("Cantidad:", quantityToBuy);
console.log("Total a pagar:", "$" + totalAmount);
console.log("Stock restante:", newStock);

// ============================================
// PASO 4: Estado después de la compra
// ============================================

// TODO: Actualiza el producto (crea nuevo objeto)
const updatedProduct = {
  name: product.name,
  price: product.price,
  stock: newStock,
  isAvailable: newStock > 0, // Se desactiva si stock llega a 0
  category: product.category
};

console.log("\n📦 Producto actualizado:");
console.log(updatedProduct);

// ============================================
// VERIFICACIÓN: Ejecuta y verifica los resultados
// ============================================
console.log("\n✅ Si ves todos los datos correctamente, ¡ejercicio completado!");
