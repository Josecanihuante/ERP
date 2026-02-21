// ========================================================================
// NovaERP — Shell de Aplicación SPA y Enrutador
// ========================================================================

(function () {
    'use strict';

    // Registro de módulos
    const modules = {
        dashboard: DashboardModule,
        financials: FinancialsModule,
        crm: CRMModule,
        inventory: InventoryModule,
        reports: ReportsModule,
        settings: SettingsModule
    };

    const moduleNames = {
        dashboard: 'Panel',
        financials: 'Finanzas',
        crm: 'CRM',
        inventory: 'Inventario',
        reports: 'Informes',
        settings: 'Configuración'
    };

    // Referencias DOM
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarNav = document.getElementById('sidebarNav');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const pageContent = document.getElementById('pageContent');
    const breadcrumbActive = document.getElementById('breadcrumbActive');
    const notifBtn = document.getElementById('notifBtn');
    const notifDropdown = document.getElementById('notifDropdown');

    // --- Enrutador ---
    function getHash() {
        return (window.location.hash || '#dashboard').replace('#', '');
    }

    function navigate(module) {
        const mod = modules[module];
        if (!mod) return;

        // Actualizar nav activo
        sidebarNav.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.module === module);
        });

        // Actualizar migas de pan
        breadcrumbActive.textContent = moduleNames[module] || module;

        // Renderizar módulo
        pageContent.style.opacity = '0';
        pageContent.style.transform = 'translateY(6px)';

        setTimeout(() => {
            pageContent.innerHTML = '';
            mod.render(pageContent);
            pageContent.style.opacity = '1';
            pageContent.style.transform = 'translateY(0)';
        }, 120);

        // Cerrar barra lateral móvil
        sidebar.classList.remove('mobile-open');
        sidebarOverlay.classList.remove('visible');
    }

    window.addEventListener('hashchange', () => navigate(getHash()));

    // --- Alternar barra lateral (colapsar) ---
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // --- Menú móvil ---
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.add('mobile-open');
        sidebarOverlay.classList.add('visible');
    });

    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        sidebarOverlay.classList.remove('visible');
    });

    // --- Menú desplegable de notificaciones ---
    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
        notifDropdown.classList.remove('open');
    });

    // --- Búsqueda ---
    const searchInput = document.getElementById('globalSearch');
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim().toLowerCase();
            if (query) {
                const matchModules = Object.keys(moduleNames).filter(k => moduleNames[k].toLowerCase().includes(query));
                if (matchModules.length > 0) {
                    window.location.hash = matchModules[0];
                }
            }
        }
    });

    // --- Inicializar ---
    navigate(getHash());

})();
