import type { Brand, Category, Product, User } from '../types'

export const categories: Category[] = [
  { id: 'cat-automation', name: 'Automatización', description: 'PLC, control y sensores para líneas industriales.' },
  { id: 'cat-energy', name: 'Energía', description: 'Protección, distribución y respaldo eléctrico.' },
  { id: 'cat-safety', name: 'Seguridad', description: 'Acceso, videovigilancia y control perimetral.' },
  { id: 'cat-connectivity', name: 'Conectividad', description: 'Cables, conectores y accesorios de integración.' },
]

export const brands: Brand[] = [
  { id: 'brand-siemens', name: 'Siemens' },
  { id: 'brand-schneider', name: 'Schneider Electric' },
  { id: 'brand-abb', name: 'ABB' },
  { id: 'brand-phoenix', name: 'Phoenix Contact' },
  { id: 'brand-omron', name: 'Omron' },
  { id: 'brand-hikvision', name: 'Hikvision' },
]

export const products: Product[] = [
  { id: 'prod-plc-s7', name: 'PLC S7 Compact', sku: 'SIEEG-PLC-001', categoryId: 'cat-automation', brandId: 'brand-siemens', price: 1890, stock: 18, description: 'Controlador compacto para automatización de procesos.' },
  { id: 'prod-hmi', name: 'Pantalla HMI 7”', sku: 'SIEEG-HMI-007', categoryId: 'cat-automation', brandId: 'brand-schneider', price: 1245, stock: 11, description: 'Interfaz táctil para operación y monitoreo local.' },
  { id: 'prod-breaker', name: 'Interruptor termomagnético 3P', sku: 'SIEEG-EN-120', categoryId: 'cat-energy', brandId: 'brand-abb', price: 420, stock: 32, description: 'Protección confiable para tableros de distribución.' },
  { id: 'prod-ups', name: 'UPS industrial 1500VA', sku: 'SIEEG-EN-450', categoryId: 'cat-energy', brandId: 'brand-schneider', price: 2300, stock: 9, description: 'Respaldo eléctrico para continuidad operativa.' },
  { id: 'prod-camera', name: 'Cámara IP 4MP', sku: 'SIEEG-SAF-210', categoryId: 'cat-safety', brandId: 'brand-hikvision', price: 980, stock: 23, description: 'Videovigilancia con analítica básica integrada.' },
  { id: 'prod-reader', name: 'Lector de acceso RFID', sku: 'SIEEG-SAF-311', categoryId: 'cat-safety', brandId: 'brand-omron', price: 670, stock: 14, description: 'Control de acceso para puertas y torniquetes.' },
  { id: 'prod-cable', name: 'Cable industrial blindado 50m', sku: 'SIEEG-CON-041', categoryId: 'cat-connectivity', brandId: 'brand-phoenix', price: 360, stock: 40, description: 'Tendido robusto para entornos con ruido eléctrico.' },
  { id: 'prod-connector', name: 'Kit de conectores M12', sku: 'SIEEG-CON-084', categoryId: 'cat-connectivity', brandId: 'brand-phoenix', price: 155, stock: 56, description: 'Accesorios de conexión para instrumentación y sensores.' },
]

export const seededUsers: User[] = [
  { id: 'user-admin-001', name: 'Administración SIEEG', email: 'admin@sieeg.com', password: 'Admin123!', role: 'admin', companyName: 'SIEEG', active: true },
  { id: 'user-company-001', name: 'Cliente Demo', email: 'empresa@sieeg.com', password: 'Empresa123!', role: 'empresa', companyName: 'Cliente Demo', active: true },
]