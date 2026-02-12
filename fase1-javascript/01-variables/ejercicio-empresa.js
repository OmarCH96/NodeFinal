/**
 * EJERCICIO TIPO EMPRESA
 * 
 * CONTEXTO:
 * Eres desarrollador backend en una empresa de e-commerce.
 * Te piden implementar la lógica para procesar un pedido.
 * 
 * REQUISITOS:
 * 1. Validar datos del pedido
 * 2. Calcular totales con descuentos
 * 3. Verificar disponibilidad
 * 4. Generar respuesta de estado
 * 
 * INSTRUCCIONES:
 * - NO cambies la estructura base
 * - Completa SOLO las secciones con // TODO
 * - Usa buenas prácticas (const/let, nombres descriptivos)
 */

// ============================================
// DATOS DE ENTRADA (simulan request de API)
// ============================================

const orderRequest = {
    customerId: 1001,
    customerEmail: "cliente@ejemplo.com",
    items: [
        { productId: 501, name: "Mouse Logitech", price: 29.99, quantity: 2 },
        { productId: 502, name: "Teclado Mecánico", price: 89.99, quantity: 1 }
    ],
    discountCode: "PROMO10",
    shippingAddress: {
        street: "Av. Principal 123",
        city: "CDMX",
        zipCode: "01000"
    }
};

console.log("📥 PEDIDO RECIBIDO");
console.log("Cliente:", orderRequest.customerEmail);
console.log("Items:", orderRequest.items.length);

// ============================================
// TODO: VALIDACIONES
// ============================================

// TODO: Valida que el pedido tiene al menos 1 item
const hasItems = orderRequest.items.length > 0;

// TODO: Valida que el email contiene "@"
const hasValidEmail = orderRequest.customerEmail.includes("@");

// TODO: Valida que hay dirección de envío
// ✅ CORREGIDO: Debe retornar boolean, no el valor de zipCode
const hasShippingAddress = Boolean(
    orderRequest.shippingAddress &&
    orderRequest.shippingAddress.street &&
    orderRequest.shippingAddress.city &&
    orderRequest.shippingAddress.zipCode
);

console.log("\n🔍 VALIDACIONES");
console.log("Tiene items:", hasItems);
console.log("Email válido:", hasValidEmail);
console.log("Dirección válida:", hasShippingAddress);

// ============================================
// TODO: CÁLCULOS
// ============================================

// TODO: Calcula el subtotal (suma de price * quantity de cada item)
// ✅ CORREGIDO: Código escalable que funciona con cualquier cantidad de items
let subtotal = 0;
for (const item of orderRequest.items) {
    subtotal += item.price * item.quantity;
}
// Nota: En Tema 2 aprenderás reduce() que hace esto en 1 línea

// TODO: Calcula el descuento (10% del subtotal si código es "PROMO10", sino 0)
const discountPercentage = orderRequest.discountCode === "PROMO10" ? 10 : 0;
const discountAmount = subtotal * (discountPercentage / 100);

// TODO: Calcula el total final (subtotal - descuento)
const totalAmount = subtotal - discountAmount;

// TODO: Define el costo de envío (gratis si total > 100, sino 15)
const shippingCost = totalAmount > 100 ? 0 : 15;

// TODO: Calcula el gran total (total + envío)
const grandTotal = totalAmount + shippingCost;

console.log("\n💰 CÁLCULOS");
console.log("Subtotal:", "$" + subtotal);
console.log("Descuento:", "-$" + discountAmount);
console.log("Envío:", "$" + shippingCost);
console.log("TOTAL:", "$" + grandTotal);

// ============================================
// TODO: LÓGICA DE NEGOCIO
// ============================================

// TODO: Determina si el pedido puede procesarse
// (debe tener items, email válido y dirección)
const canProcess = hasItems && hasValidEmail && hasShippingAddress;

// TODO: Define el estado del pedido
// "approved" si canProcess es true, sino "rejected"
const orderStatus = canProcess ? "approved" : "rejected";

// TODO: Define un mensaje apropiado
const statusMessage = canProcess
    ? "Pedido procesado exitosamente"
    : "Pedido rechazado: faltan datos requeridos";

// ============================================
// RESPUESTA (como retornaría tu API)
// ============================================

const orderResponse = {
    success: canProcess,
    orderId: Date.now(),
    status: orderStatus,
    message: statusMessage,
    summary: {
        itemCount: orderRequest.items.length,
        subtotal: subtotal,
        discount: discountAmount,
        shipping: shippingCost,
        total: grandTotal
    },
    estimatedDelivery: canProcess ? "3-5 días hábiles" : null
};

console.log("\n✅ RESPUESTA API");
console.log(orderResponse);

// ============================================
// AUTO-VALIDACIÓN
// ============================================

console.log("\n🎯 VERIFICACIÓN AUTOMÁTICA:");
console.log("El subtotal debe ser 149.97:", subtotal === 149.97 ? "✅" : "❌");
console.log("El descuento debe ser 14.997:", Math.round(discountAmount * 100) / 100 === 15.00 ? "✅" : "❌");
console.log("El total debe estar entre 134-150:", grandTotal > 134 && grandTotal < 150 ? "✅" : "❌");
console.log("El pedido debe ser aprobado:", orderStatus === "approved" ? "✅" : "❌");
