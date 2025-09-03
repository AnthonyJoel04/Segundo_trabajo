const students = [
  { id: 1, name: "Ana", age: 22, course: "JavaScript", grade: 92 },
  { id: 2, name: "Luis", age: 19, course: "Python", grade: 78 },
  { id: 3, name: "Sara", age: 24, course: "JavaScript", grade: 84 },
  { id: 4, name: "Mateo", age: 21, course: "Java", grade: 88 },
  { id: 5, name: "Val", age: 18, course: "JavaScript", grade: 67 },
  { id: 6, name: "Leo", age: 27, course: "JavaScript", grade: 99 },
];

const products = [
  { id: "P-001", name: "Mouse", brand: "Logi", category: "Peripherals", price: 19.99, stock: 55 },
  { id: "P-002", name: "Keyboard", brand: "Logi", category: "Peripherals", price: 49.99, stock: 35 },
  { id: "P-003", name: "Monitor 24\"", brand: "Viewit", category: "Displays", price: 159.99, stock: 12 },
  { id: "P-004", name: "Laptop 14\"", brand: "Nova", category: "Computers", price: 799.00, stock: 8 },
  { id: "P-005", name: "Hub USB-C", brand: "Nova", category: "Accessories", price: 29.50, stock: 64 },
  { id: "P-006", name: "SSD 1TB", brand: "FastMem", category: "Storage", price: 89.90, stock: 25 },
  { id: "P-007", name: "Monitor 27\"", brand: "Viewit", category: "Displays", price: 239.99, stock: 5 },
];
const getJsStudentsAbove80 = (arr) =>
  arr.filter((s) => s.course === "JavaScript" && s.grade > 80);

const getAverageGrade = (arr) =>
  arr.reduce((acc, s) => acc + s.grade, 0) / (arr.length || 1);

const getNamesAboveAge = (arr, minAge = 21) =>
  arr.filter((s) => s.age > minAge).map((s) => s.name);

const getTopStudent = (arr) =>
  arr.reduce((best, s) => (s.grade > (best?.grade ?? -Infinity) ? s : best), null);

console.log("\n=== EJERCICIO 1 ===");
console.log("JS > 80:", getJsStudentsAbove80(students));
console.log("Promedio notas:", getAverageGrade(students).toFixed(2));
console.log("Nombres > 20 años:", getNamesAboveAge(students, 20));
console.log("Mejor estudiante:", getTopStudent(students));

class Product {
  constructor({ id, name, price, category, stock, brand }) {
    this.id = id;
    this.name = name;
    this.price = Number(price);
    this.category = category;
    this.stock = Number(stock);
    this.brand = brand ?? null;
  }

  updateStock(delta) {
    const next = this.stock + Number(delta);
    this.stock = Math.max(0, next);
    return this.stock;
  }

  calculateDiscount(percent) {
    const p = Math.min(Math.max(Number(percent), 0), 100);
    const discounted = +(this.price * (1 - p / 100)).toFixed(2);
    return { ...this, price: discounted };
  }

  getInfo() {
    return `${this.name} [${this.id}] - ${this.category} - $${this.price.toFixed(2)} - stock: ${this.stock}`;
  }

  static getTotalValue(products) {
    return products.reduce((acc, pr) => acc + pr.price * pr.stock, 0);
  }

  static applyCategoryDiscount(products, rules) {
    return products.map((p) => {
      const percent = rules[p.category] ?? 0;
      return new Product(new Product(p).calculateDiscount(percent));
    });
  }
}

const classProducts = products.slice(0, 5).map((p) => new Product(p));

console.log("\n=== EJERCICIO 2 ===");
console.log("Productos (info):");
classProducts.forEach((p) => console.log(" -", p.getInfo()));
console.log("Valor inventario:", Product.getTotalValue(classProducts).toFixed(2));
console.log("Update stock P-001 (-10):", classProducts[0].updateStock(-10));
const discountRules = { Peripherals: 10, Computers: 5 };
const discounted = Product.applyCategoryDiscount(classProducts, discountRules);
console.log("Descuentos por categoría:", discounted.map((p) => `${p.id}:${p.price}`));

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  return re.test(String(email).trim());
}
function validatePassword(password) {
  const s = String(password);
  const long = s.length >= 8;
  const up = /[A-Z]/.test(s);
  const low = /[a-z]/.test(s);
  const dig = /\d/.test(s);
  const sp = /[^A-Za-z0-9]/.test(s);
  return long && up && low && dig && sp;
}
function validateAge(age) {
  const n = Number(age);
  return Number.isInteger(n) && n >= 0 && n <= 120;
}
function validateProduct(product) {
  const required = ["id", "name", "price", "category", "stock"];
  const hasFields = required.every((k) => Object.prototype.hasOwnProperty.call(product, k));
  if (!hasFields) return false;
  const priceOk = typeof product.price === "number" && product.price > 0;
  const stockOk = Number.isFinite(product.stock) && product.stock >= 0;
  const idOk = typeof product.id === "string" && product.id.length > 0;
  const nameOk = typeof product.name === "string" && product.name.length > 0;
  const catOk = typeof product.category === "string" && product.category.length > 0;
  return priceOk && stockOk && idOk && nameOk && catOk;
}

console.log("\n=== EJERCICIO 3 ===");
console.log("Email válido:", validateEmail("user@test.com"));
console.log("Pass válida:", validatePassword("Fx!2024abc"));
console.log("Edad válida (23):", validateAge(23));
console.log("Producto válido (P-002):", validateProduct(products[1]));

const filterByPriceRange = (arr, min = 0, max = Infinity) =>
  arr.filter((p) => p.price >= min && p.price <= max);

const groupBy = (arr, key) =>
  arr.reduce((acc, item) => {
    const k = item[key];
    acc[k] ||= [];
    acc[k].push(item);
    return acc;
  }, {});

const findByBrand = (arr, brand) =>
  arr.filter((p) => p.brand?.toLowerCase() === String(brand).toLowerCase());

const statsByCategory = (arr) => {
  return Object.entries(groupBy(arr, "category")).reduce((acc, [cat, items]) => {
    const count = items.length;
    const avgPrice = items.reduce((s, p) => s + p.price, 0) / count;
    const totalInventoryValue = items.reduce((s, p) => s + p.price * p.stock, 0);
    acc[cat] = {
      count,
      avgPrice: +avgPrice.toFixed(2),
      totalInventoryValue: +totalInventoryValue.toFixed(2),
    };
    return acc;
  }, {});
};

console.log("\n=== EJERCICIO 4 ===");
console.log("Rango 20..100:", filterByPriceRange(products, 20, 100).map((p) => p.id));
console.log("Agrupado por categoría:", groupBy(products, "category"));
console.log("Marca 'Viewit':", findByBrand(products, "Viewit").map((p) => p.id));
console.log("Stats por categoría:", statsByCategory(products));

const IVA = 0.19;

const withPriceWithTax = (arr, tax = IVA) =>
  arr.map((p) => ({ ...p, priceWithTax: +(p.price * (1 + tax)).toFixed(2) }));

const withStatus = (arr) =>
  arr.map((p) => {
    let status = "Low";
    if (p.stock >= 50) status = "High";
    else if (p.stock >= 20) status = "Medium";
    return { ...p, status };
  });

const inventorySummaryByCategory = (arr) =>
  arr.reduce((acc, p) => {
    const cat = p.category;
    acc[cat] ||= { count: 0, units: 0, totalValue: 0 };
    acc[cat].count += 1;
    acc[cat].units += p.stock;
    acc[cat].totalValue += p.price * p.stock;
    return acc;
  }, {});

console.log("\n=== EJERCICIO 5 ===");
const withTax = withPriceWithTax(products);
const withStatuses = withStatus(withTax);
console.log("Con IVA y status (primeros 3):", withStatuses.slice(0, 3));
console.log("Resumen inventario por categoría:", inventorySummaryByCategory(products));

module.exports = {
  getJsStudentsAbove80, getAverageGrade, getNamesAboveAge, getTopStudent,
  Product,
  validateEmail, validatePassword, validateAge, validateProduct,
  filterByPriceRange, groupBy, findByBrand, statsByCategory,
  withPriceWithTax, withStatus, inventorySummaryByCategory,
  datasets: { students, products }
};
