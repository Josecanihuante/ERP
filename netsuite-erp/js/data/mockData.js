// ========================================================================
// NovaERP — Capa de Datos de Ejemplo
// Proporciona datos de muestra realistas para todos los módulos ERP
// ========================================================================

const MockData = {
    // --- Información de Empresa ---
    company: {
        name: 'Vertex Technologies Inc.',
        address: '1200 Innovation Drive, Suite 400',
        city: 'San Francisco, CA 94107',
        phone: '+1 (415) 555-0199',
        email: 'info@vertextech.com',
        website: 'www.vertextech.com',
        taxId: '94-2847391',
        currency: 'USD',
        fiscalYearStart: 'Enero'
    },

    // --- KPIs del Panel ---
    kpis: {
        revenue: { value: 2847650, change: 12.5, period: 'vs mes anterior' },
        orders: { value: 1284, change: 8.3, period: 'vs mes anterior' },
        customers: { value: 4721, change: 5.1, period: 'vs mes anterior' },
        profitMargin: { value: 24.8, change: -1.2, period: 'vs mes anterior' }
    },

    // --- Datos de Ingresos Mensuales (para gráficos) ---
    revenueData: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        datasets: {
            thisYear: [1850000, 2100000, 1950000, 2340000, 2150000, 2560000, 2380000, 2710000, 2490000, 2630000, 2780000, 2847650],
            lastYear: [1620000, 1780000, 1710000, 1940000, 1880000, 2120000, 2040000, 2230000, 2150000, 2310000, 2400000, 2520000]
        }
    },

    // --- Ventas por Categoría (gráfico de dona) ---
    salesByCategory: {
        labels: ['Software Empresarial', 'Servicios en la Nube', 'Consultoría', 'Hardware', 'Soporte y Mantenimiento'],
        data: [42, 28, 15, 8, 7],
        colors: ['#0C6980', '#E87722', '#10B981', '#3B82F6', '#8B5CF6']
    },

    // --- Transacciones Recientes ---
    transactions: [
        { id: 'FAC-1042', customer: 'Acme Corporation', type: 'Factura', amount: 15750.00, status: 'pagada', date: '2026-02-20' },
        { id: 'FAC-1041', customer: 'Global Dynamics', type: 'Factura', amount: 32400.00, status: 'pendiente', date: '2026-02-19' },
        { id: 'OC-0587', customer: 'TechParts Supply Co.', type: 'Orden de Compra', amount: 8920.00, status: 'procesando', date: '2026-02-19' },
        { id: 'FAC-1040', customer: 'Initech Solutions', type: 'Factura', amount: 4550.00, status: 'vencida', date: '2026-02-15' },
        { id: 'NC-0023', customer: 'Stark Industries', type: 'Nota de Crédito', amount: -2340.00, status: 'completada', date: '2026-02-14' },
        { id: 'FAC-1039', customer: 'Massive Dynamic', type: 'Factura', amount: 67800.00, status: 'pagada', date: '2026-02-13' },
        { id: 'OC-0586', customer: 'Hardware Plus Inc.', type: 'Orden de Compra', amount: 12450.00, status: 'completada', date: '2026-02-12' },
        { id: 'FAC-1038', customer: 'Cyberdyne Systems', type: 'Factura', amount: 28700.00, status: 'pagada', date: '2026-02-10' }
    ],

    // --- Tareas / Recordatorios ---
    tasks: [
        { text: 'Revisar estados financieros del T4', due: '2026-02-22', overdue: false },
        { text: 'Aprobar orden de compra OC-0588', due: '2026-02-21', overdue: false },
        { text: 'Dar seguimiento a Global Dynamics por FAC-1041', due: '2026-02-23', overdue: false },
        { text: 'Presentar documentos de declaración fiscal', due: '2026-02-18', overdue: true },
        { text: 'Programar revisión trimestral de negocio', due: '2026-02-25', overdue: false }
    ],

    // --- Plan de Cuentas ---
    accounts: [
        { number: '1000', name: 'Efectivo y Equivalentes', type: 'Activo', balance: 847320.50 },
        { number: '1100', name: 'Cuentas por Cobrar', type: 'Activo', balance: 423150.00 },
        { number: '1200', name: 'Inventario', type: 'Activo', balance: 312800.00 },
        { number: '1500', name: 'Propiedad y Equipos', type: 'Activo', balance: 890000.00 },
        { number: '2000', name: 'Cuentas por Pagar', type: 'Pasivo', balance: 156420.00 },
        { number: '2100', name: 'Pasivos Acumulados', type: 'Pasivo', balance: 87300.00 },
        { number: '2500', name: 'Deuda a Largo Plazo', type: 'Pasivo', balance: 450000.00 },
        { number: '3000', name: 'Capital Social', type: 'Patrimonio', balance: 500000.00 },
        { number: '3100', name: 'Utilidades Retenidas', type: 'Patrimonio', balance: 1279550.50 },
        { number: '4000', name: 'Ingresos por Productos', type: 'Ingreso', balance: 2847650.00 },
        { number: '4100', name: 'Ingresos por Servicios', type: 'Ingreso', balance: 965400.00 },
        { number: '5000', name: 'Costo de Ventas', type: 'Gasto', balance: 1234500.00 },
        { number: '5100', name: 'Salarios y Sueldos', type: 'Gasto', balance: 876000.00 },
        { number: '5200', name: 'Alquiler y Servicios', type: 'Gasto', balance: 144000.00 },
        { number: '5300', name: 'Marketing y Publicidad', type: 'Gasto', balance: 238400.00 }
    ],

    // --- Estado de Resultados ---
    incomeStatement: {
        revenue: [
            { label: 'Ingresos por Productos', amount: 2847650 },
            { label: 'Ingresos por Servicios', amount: 965400 },
            { label: 'Otros Ingresos', amount: 42300 }
        ],
        expenses: [
            { label: 'Costo de Ventas', amount: 1234500 },
            { label: 'Salarios y Sueldos', amount: 876000 },
            { label: 'Alquiler y Servicios', amount: 144000 },
            { label: 'Marketing y Publicidad', amount: 238400 },
            { label: 'Depreciación', amount: 89000 },
            { label: 'Gastos Generales y Administrativos', amount: 156200 }
        ]
    },

    // --- Asientos Contables ---
    journalEntries: [
        { id: 'AC-001', date: '2026-02-20', description: 'Provisión de nómina mensual', debit: 73000, credit: 73000, status: 'registrado' },
        { id: 'AC-002', date: '2026-02-19', description: 'Reconocimiento de ingreso - Acme Corp', debit: 15750, credit: 15750, status: 'registrado' },
        { id: 'AC-003', date: '2026-02-18', description: 'Gasto de depreciación - Febrero', debit: 7416.67, credit: 7416.67, status: 'registrado' },
        { id: 'AC-004', date: '2026-02-17', description: 'Ajuste de seguro prepagado', debit: 4200, credit: 4200, status: 'borrador' },
        { id: 'AC-005', date: '2026-02-15', description: 'Cancelación de deuda incobrable', debit: 3800, credit: 3800, status: 'pendiente' },
        { id: 'AC-006', date: '2026-02-14', description: 'Ajuste de inventario', debit: 12500, credit: 12500, status: 'registrado' }
    ],

    // --- Clientes ---
    customers: [
        { id: 'C001', name: 'Acme Corporation', contact: 'Wile E. Coyote', email: 'wcoyote@acme.com', phone: '(555) 012-3456', status: 'activo', totalRevenue: 284500, lastOrder: '2026-02-20' },
        { id: 'C002', name: 'Global Dynamics', contact: 'Jack Carter', email: 'jcarter@globaldyn.com', phone: '(555) 024-6789', status: 'activo', totalRevenue: 567200, lastOrder: '2026-02-19' },
        { id: 'C003', name: 'Initech Solutions', contact: 'Peter Gibbons', email: 'pgibbons@initech.com', phone: '(555) 036-1234', status: 'inactivo', totalRevenue: 42300, lastOrder: '2026-01-15' },
        { id: 'C004', name: 'Stark Industries', contact: 'Pepper Potts', email: 'ppotts@stark.com', phone: '(555) 048-5678', status: 'activo', totalRevenue: 1234500, lastOrder: '2026-02-14' },
        { id: 'C005', name: 'Massive Dynamic', contact: 'Nina Sharp', email: 'nsharp@massdyn.com', phone: '(555) 060-9012', status: 'activo', totalRevenue: 892700, lastOrder: '2026-02-13' },
        { id: 'C006', name: 'Cyberdyne Systems', contact: 'Miles Dyson', email: 'mdyson@cyberdyne.com', phone: '(555) 072-3456', status: 'activo', totalRevenue: 456800, lastOrder: '2026-02-10' },
        { id: 'C007', name: 'Umbrella Corp', contact: 'Albert Wesker', email: 'awesker@umbrella.com', phone: '(555) 084-7890', status: 'prospecto', totalRevenue: 0, lastOrder: '-' },
        { id: 'C008', name: 'Wayne Enterprises', contact: 'Lucius Fox', email: 'lfox@wayne.com', phone: '(555) 096-2345', status: 'activo', totalRevenue: 2145000, lastOrder: '2026-02-18' }
    ],

    // --- Pipeline de Ventas ---
    pipeline: {
        stages: [
            {
                name: 'Calificación', color: '#3B82F6',
                deals: [
                    { title: 'Migración a la Nube - Umbrella Corp', amount: 78000, contact: 'Albert Wesker', daysInStage: 3 },
                    { title: 'Implementación ERP - Oscorp', amount: 125000, contact: 'Norman Osborn', daysInStage: 7 }
                ]
            },
            {
                name: 'Propuesta', color: '#E87722',
                deals: [
                    { title: 'Suite de Analítica - LexCorp', amount: 92000, contact: 'Mercy Graves', daysInStage: 5 },
                    { title: 'Mejora de Seguridad - Vought Intl', amount: 64000, contact: 'Madelyn Stillwell', daysInStage: 12 },
                    { title: 'Personalización CRM - Hooli', amount: 35000, contact: 'Gavin Belson', daysInStage: 2 }
                ]
            },
            {
                name: 'Negociación', color: '#8B5CF6',
                deals: [
                    { title: 'Licencia Empresarial - Wayne Ent.', amount: 240000, contact: 'Lucius Fox', daysInStage: 8 }
                ]
            },
            {
                name: 'Cerrada Ganada', color: '#10B981',
                deals: [
                    { title: 'Renovación Anual - Acme Corp', amount: 156000, contact: 'Wile E. Coyote', daysInStage: 0 },
                    { title: 'Contrato de Soporte - Stark Ind.', amount: 89000, contact: 'Pepper Potts', daysInStage: 0 }
                ]
            }
        ]
    },

    // --- Actividades CRM ---
    activities: [
        { type: 'llamada', text: 'Llamada con Lucius Fox sobre renovación de Licencia Empresarial', time: 'Hace 2 horas', color: '#3B82F6' },
        { type: 'email', text: 'Propuesta enviada a Gavin Belson para Personalización CRM', time: 'Hace 4 horas', color: '#10B981' },
        { type: 'reunión', text: 'Reunión demo con Umbrella Corp programada para el 25 Feb', time: 'Hace 6 horas', color: '#8B5CF6' },
        { type: 'nota', text: 'Información de contacto actualizada para Massive Dynamic', time: 'Hace 1 día', color: '#E87722' },
        { type: 'negocio', text: 'Se movió "Renovación Anual - Acme Corp" a Cerrada Ganada', time: 'Hace 1 día', color: '#10B981' },
        { type: 'tarea', text: 'Seguimiento de factura vencida de Initech Solutions', time: 'Hace 2 días', color: '#EF4444' }
    ],

    // --- Inventario / Productos ---
    products: [
        { sku: 'SW-ENT-001', name: 'Licencia Suite Empresarial', category: 'Software', price: 12500, stock: 999, reorderLevel: 0, status: 'activo' },
        { sku: 'SW-CRM-002', name: 'Módulo Adicional CRM', category: 'Software', price: 3500, stock: 999, reorderLevel: 0, status: 'activo' },
        { sku: 'HW-SRV-001', name: 'ProServer X2000', category: 'Hardware', price: 8750, stock: 24, reorderLevel: 10, status: 'activo' },
        { sku: 'HW-SRV-002', name: 'ProServer X4000', category: 'Hardware', price: 14200, stock: 8, reorderLevel: 10, status: 'bajo-stock' },
        { sku: 'HW-NET-001', name: 'NetSwitch Pro 48 Puertos', category: 'Hardware', price: 2350, stock: 42, reorderLevel: 15, status: 'activo' },
        { sku: 'HW-STR-001', name: 'CloudStore NAS 8TB', category: 'Hardware', price: 4800, stock: 3, reorderLevel: 5, status: 'bajo-stock' },
        { sku: 'SV-CON-001', name: 'Consultoría de Implementación (por día)', category: 'Servicios', price: 2400, stock: 999, reorderLevel: 0, status: 'activo' },
        { sku: 'SV-SUP-001', name: 'Paquete de Soporte Premium', category: 'Servicios', price: 18000, stock: 999, reorderLevel: 0, status: 'activo' },
        { sku: 'HW-WKS-001', name: 'Estación de Trabajo DevStation Pro', category: 'Hardware', price: 5600, stock: 15, reorderLevel: 8, status: 'activo' },
        { sku: 'SW-ANA-001', name: 'Módulo de Panel Analítico', category: 'Software', price: 4200, stock: 999, reorderLevel: 0, status: 'activo' }
    ],

    // --- Órdenes de Compra ---
    purchaseOrders: [
        { id: 'OC-0588', vendor: 'TechParts Supply Co.', date: '2026-02-21', amount: 34500, status: 'pendiente', items: 5 },
        { id: 'OC-0587', vendor: 'TechParts Supply Co.', date: '2026-02-19', amount: 8920, status: 'procesando', items: 3 },
        { id: 'OC-0586', vendor: 'Hardware Plus Inc.', date: '2026-02-12', amount: 12450, status: 'completada', items: 7 },
        { id: 'OC-0585', vendor: 'Silicon Valley Chips', date: '2026-02-08', amount: 56200, status: 'completada', items: 12 },
        { id: 'OC-0584', vendor: 'NetGear Solutions', date: '2026-02-05', amount: 15800, status: 'completada', items: 4 }
    ],

    // --- Catálogo de Informes ---
    reports: [
        { name: 'Estado de Resultados', category: 'Financiero', description: 'Resumen mensual de P&G', icon: 'dollar' },
        { name: 'Balance General', category: 'Financiero', description: 'Activos, pasivos y patrimonio', icon: 'scale' },
        { name: 'Flujo de Efectivo', category: 'Financiero', description: 'Operación, inversión y financiamiento', icon: 'trending' },
        { name: 'Antigüedad de Cuentas', category: 'Financiero', description: 'Análisis de antigüedad CxC/CxP', icon: 'clock' },
        { name: 'Ventas por Cliente', category: 'Ventas', description: 'Desglose de ingresos por cliente', icon: 'users' },
        { name: 'Ventas por Producto', category: 'Ventas', description: 'Desglose de ingresos por producto', icon: 'box' },
        { name: 'Informe de Pipeline', category: 'Ventas', description: 'Valor actual del pipeline por etapa', icon: 'pipeline' },
        { name: 'Valuación de Inventario', category: 'Inventario', description: 'Valor de stock por artículo y ubicación', icon: 'box' },
        { name: 'Informe de Reorden', category: 'Inventario', description: 'Artículos bajo el umbral de reorden', icon: 'alert' },
        { name: 'Adquisición de Clientes', category: 'Marketing', description: 'Nuevos clientes y tasas de conversión', icon: 'users' },
        { name: 'Compensación de Empleados', category: 'RRHH', description: 'Resumen de salarios y beneficios', icon: 'users' },
        { name: 'Resumen Fiscal', category: 'Impuestos', description: 'Obligaciones y pagos de impuestos', icon: 'dollar' }
    ],

    // --- Datos de gráficos de informes ---
    reportChartData: {
        cashFlow: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
            operating: [180000, 210000, 195000, 234000, 215000, 256000],
            investing: [-45000, -32000, -58000, -21000, -67000, -38000],
            financing: [-20000, -20000, -20000, -20000, -20000, -20000]
        },
        salesByCustomer: {
            labels: ['Wayne Ent.', 'Stark Ind.', 'Massive Dyn.', 'Global Dyn.', 'Cyberdyne', 'Acme Corp'],
            data: [2145000, 1234500, 892700, 567200, 456800, 284500]
        }
    },

    // --- Usuarios (para configuración) ---
    users: [
        { name: 'Juan Díaz', email: 'jdiaz@vertextech.com', role: 'Administrador', status: 'activo', lastLogin: '2026-02-21 08:04' },
        { name: 'Sara Chen', email: 'schen@vertextech.com', role: 'Contadora', status: 'activo', lastLogin: '2026-02-21 07:30' },
        { name: 'Miguel Johnson', email: 'mjohnson@vertextech.com', role: 'Gerente de Ventas', status: 'activo', lastLogin: '2026-02-20 18:15' },
        { name: 'Emilia Davis', email: 'edavis@vertextech.com', role: 'Gerente de Inventario', status: 'activo', lastLogin: '2026-02-20 16:42' },
        { name: 'Tomás Wilson', email: 'twilson@vertextech.com', role: 'Solo Lectura', status: 'inactivo', lastLogin: '2026-02-01 09:00' }
    ]
};

// --- Funciones de Utilidad ---
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

function formatNumber(num) {
    return new Intl.NumberFormat('es-ES').format(num);
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusBadge(status) {
    const map = {
        'pagada': 'badge-success',
        'completada': 'badge-success',
        'activo': 'badge-success',
        'registrado': 'badge-success',
        'pendiente': 'badge-warning',
        'borrador': 'badge-warning',
        'prospecto': 'badge-info',
        'procesando': 'badge-info',
        'vencida': 'badge-danger',
        'inactivo': 'badge-neutral',
        'bajo-stock': 'badge-danger'
    };
    const labels = {
        'pagada': 'Pagada', 'completada': 'Completada', 'activo': 'Activo',
        'registrado': 'Registrado', 'pendiente': 'Pendiente', 'borrador': 'Borrador',
        'prospecto': 'Prospecto', 'procesando': 'Procesando', 'vencida': 'Vencida',
        'inactivo': 'Inactivo', 'bajo-stock': 'Bajo Stock'
    };
    return `<span class="badge ${map[status] || 'badge-neutral'}">${labels[status] || status}</span>`;
}
