/**
 * EJEMPLO REAL: Sistema de gestión de usuarios
 * Caso: Registro de usuario en una API empresarial
 */

// ============================================
// RECEPCIÓN DE DATOS (como llegan de la API)
// ============================================

const newUserData = {
    email: "juan.perez@empresa.com",
    password: "SecurePass123",
    firstName: "Juan",
    lastName: "Pérez",
    age: 28,
    country: "México"
};

console.log("📥 Datos recibidos:", newUserData);

// ============================================
// VALIDACIONES (lógica de negocio)
// ============================================

// Tipos correctos
const isEmailValid = typeof newUserData.email === "string";
const isAgeValid = typeof newUserData.age === "number";

console.log("\n🔍 Validaciones:");
console.log("Email válido:", isEmailValid);
console.log("Edad válida:", isAgeValid);

// Lógica de negocio
const isAdult = newUserData.age >= 18;
const hasMinimumData = newUserData.email && newUserData.password;

console.log("Es mayor de edad:", isAdult);
console.log("Tiene datos mínimos:", hasMinimumData);

// ============================================
// CONSTRUCCIÓN DEL REGISTRO (como se guarda)
// ============================================

const userRecord = {
    id: Date.now(), // ID temporal (en producción viene de DB)
    email: newUserData.email.toLowerCase(),
    firstName: newUserData.firstName,
    lastName: newUserData.lastName,
    age: newUserData.age,
    isActive: true,
    role: "user", // rol por defecto
    createdAt: new Date().toISOString(),
    lastLogin: null // aún no ha iniciado sesión
};

console.log("\n💾 Usuario creado en sistema:");
console.log(userRecord);

// ============================================
// ESTADO DE LA OPERACIÓN
// ============================================

const operationStatus = {
    success: true,
    message: "Usuario registrado exitosamente",
    userId: userRecord.id,
    statusCode: 201 // HTTP 201 Created
};

console.log("\n✅ Respuesta API:");
console.log(operationStatus);
