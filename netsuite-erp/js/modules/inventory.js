// ========================================================================
// NovaERP — Módulo de Inventario (Interactivo)
// ========================================================================

const InventoryModule = {
    activeTab: 'products',

    render(container) {
        container.innerHTML = this.getHTML();
        this.initTabs();
        this.initHeaderButtons();
        this.showTab(this.activeTab);
    },

    getHTML() {
        const totalProducts = MockData.products.length;
        const lowStock = MockData.products.filter(p => p.status === 'bajo-stock').length;
        const totalValue = MockData.products.reduce((s, p) => s + (p.price * (p.stock < 999 ? p.stock : 0)), 0);
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Gestión de Inventario</h1>
                    <p class="page-subtitle">Controle productos, niveles de stock y órdenes de compra</p>
                </div>
                <div class="page-actions">
                    <button class="btn btn-secondary" id="invExportBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                        Exportar
                    </button>
                    <button class="btn btn-primary" id="addProductBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                        Agregar Producto
                    </button>
                </div>
            </div>
            <div class="kpi-grid">
                <div class="kpi-card animate-card" style="--kpi-color:#0C6980;--kpi-bg:rgba(12,105,128,0.1)"><div class="kpi-value">${totalProducts}</div><div class="kpi-label">Productos Totales</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#EF4444;--kpi-bg:rgba(239,68,68,0.1)"><div class="kpi-value">${lowStock}</div><div class="kpi-label">Alertas de Bajo Stock</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#10B981;--kpi-bg:rgba(16,185,129,0.1)"><div class="kpi-value">${formatCurrency(totalValue)}</div><div class="kpi-label">Valor del Inventario (Hardware)</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#E87722;--kpi-bg:rgba(232,119,34,0.1)"><div class="kpi-value">${MockData.purchaseOrders.filter(p => p.status !== 'completada').length}</div><div class="kpi-label">OC Pendientes</div></div>
            </div>
            <div class="tabs" id="inventoryTabs">
                <div class="tab active" data-tab="products">Productos</div>
                <div class="tab" data-tab="purchase-orders">Órdenes de Compra</div>
                <div class="tab" data-tab="reorder">Alertas de Reorden</div>
            </div>
            <div id="inventoryTabContent"></div>
        `;
    },

    initHeaderButtons() {
        document.getElementById('addProductBtn')?.addEventListener('click', () => this.showAddProductForm());
        document.getElementById('invExportBtn')?.addEventListener('click', () => {
            const h = ['SKU', 'Nombre', 'Categoría', 'Precio', 'Stock', 'Estado'];
            const r = MockData.products.map(p => [p.sku, p.name, p.category, p.price, p.stock, p.status]);
            UI.exportCSV('inventario_productos.csv', h, r);
        });
    },

    initTabs() {
        document.querySelectorAll('#inventoryTabs .tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('#inventoryTabs .tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.activeTab = tab.dataset.tab;
                this.showTab(this.activeTab);
            });
        });
    },

    showTab(tabName) {
        const content = document.getElementById('inventoryTabContent');
        switch (tabName) {
            case 'products': content.innerHTML = this.renderProducts(); this.initProductInteractions(); break;
            case 'purchase-orders': content.innerHTML = this.renderPurchaseOrders(); this.initPOButtons(); break;
            case 'reorder': content.innerHTML = this.renderReorderAlerts(); break;
        }
    },

    renderProducts() {
        return `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-md)">
                <div class="search-box" style="width:280px">
                    <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <input type="text" class="search-input" placeholder="Buscar productos..." id="productSearch">
                </div>
                <div style="display:flex;gap:4px">
                    <button class="btn btn-icon btn-secondary view-toggle active" data-view="grid"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg></button>
                    <button class="btn btn-icon btn-secondary view-toggle" data-view="list"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></button>
                </div>
            </div>
            <div id="productView">${this.renderProductGrid(MockData.products)}</div>
        `;
    },

    renderProductGrid(products) {
        return `<div class="product-grid">${products.map(p => `
            <div class="product-card animate-card">
                <div class="product-image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg></div>
                <div class="product-info">
                    <div class="product-name">${p.name}</div>
                    <div class="product-sku">${p.sku} · ${p.category}</div>
                    <div class="product-meta">
                        <span class="product-price">${formatCurrency(p.price)}</span>
                        ${p.stock < 999 ? `<span class="product-stock"><span class="stock-indicator"><span class="stock-dot ${p.stock <= p.reorderLevel ? 'stock-low' : p.stock <= p.reorderLevel * 2 ? 'stock-medium' : 'stock-high'}"></span>${p.stock} uds</span></span>` : '<span class="badge badge-info">Ilimitado</span>'}
                    </div>
                </div>
            </div>
        `).join('')}</div>`;
    },

    renderProductList(products) {
        return `<div class="card"><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>SKU</th><th>Producto</th><th>Categoría</th><th class="text-right">Precio</th><th class="text-right">Stock</th><th>Estado</th></tr></thead><tbody>
            ${products.map(p => `<tr><td style="color:var(--text-tertiary)">${p.sku}</td><td><strong>${p.name}</strong></td><td><span class="badge badge-neutral">${p.category}</span></td><td class="text-right" style="font-weight:600">${formatCurrency(p.price)}</td><td class="text-right">${p.stock < 999 ? p.stock : '∞'}</td><td>${getStatusBadge(p.status)}</td></tr>`).join('')}
        </tbody></table></div></div></div>`;
    },

    initProductInteractions() {
        document.querySelectorAll('.view-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-toggle').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('productView').innerHTML = btn.dataset.view === 'grid' ? this.renderProductGrid(MockData.products) : this.renderProductList(MockData.products);
            });
        });
        document.getElementById('productSearch')?.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = MockData.products.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
            const isGrid = document.querySelector('.view-toggle.active')?.dataset.view === 'grid';
            document.getElementById('productView').innerHTML = isGrid ? this.renderProductGrid(filtered) : this.renderProductList(filtered);
        });
    },

    renderPurchaseOrders() {
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Órdenes de Compra</span>
            <button class="btn btn-primary" id="newPOBtn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg> Nueva OC</button>
        </div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>OC #</th><th>Proveedor</th><th>Fecha</th><th class="text-center">Artículos</th><th class="text-right">Monto</th><th>Estado</th></tr></thead><tbody>
            ${MockData.purchaseOrders.map(po => `<tr><td><strong>${po.id}</strong></td><td>${po.vendor}</td><td style="color:var(--text-tertiary)">${formatDate(po.date)}</td><td class="text-center">${po.items}</td><td class="text-right" style="font-weight:600">${formatCurrency(po.amount)}</td><td>${getStatusBadge(po.status)}</td></tr>`).join('')}
        </tbody></table></div></div></div>`;
    },

    initPOButtons() {
        document.getElementById('newPOBtn')?.addEventListener('click', () => this.showNewPOForm());
    },

    renderReorderAlerts() {
        const low = MockData.products.filter(p => p.stock < 999 && p.stock <= p.reorderLevel);
        const near = MockData.products.filter(p => p.stock < 999 && p.stock > p.reorderLevel && p.stock <= p.reorderLevel * 2);
        return `
            ${low.length > 0 ? `<div class="card animate-card" style="margin-bottom:var(--space-lg);border-left:4px solid var(--color-danger)"><div class="card-header"><span class="card-title" style="color:var(--color-danger)">⚠ Crítico — Bajo Nivel de Reorden</span></div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>SKU</th><th>Producto</th><th class="text-right">Stock</th><th class="text-right">Nivel de Reorden</th><th class="text-right">Acción</th></tr></thead><tbody>
                ${low.map(p => `<tr><td>${p.sku}</td><td><strong>${p.name}</strong></td><td class="text-right" style="color:var(--color-danger);font-weight:600">${p.stock}</td><td class="text-right">${p.reorderLevel}</td><td class="text-right"><button class="btn btn-primary" style="font-size:11px;padding:4px 12px" onclick="InventoryModule.quickPO('${p.name}',${p.reorderLevel * 3},${p.price})">Pedir ${p.reorderLevel * 3}</button></td></tr>`).join('')}
            </tbody></table></div></div></div>` : ''}
            ${near.length > 0 ? `<div class="card animate-card" style="border-left:4px solid var(--color-warning)"><div class="card-header"><span class="card-title" style="color:var(--color-warning)">⚡ Advertencia — Cerca del Nivel de Reorden</span></div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>SKU</th><th>Producto</th><th class="text-right">Stock</th><th class="text-right">Nivel de Reorden</th><th class="text-right">Acción</th></tr></thead><tbody>
                ${near.map(p => `<tr><td>${p.sku}</td><td><strong>${p.name}</strong></td><td class="text-right" style="color:var(--color-warning);font-weight:600">${p.stock}</td><td class="text-right">${p.reorderLevel}</td><td class="text-right"><button class="btn btn-secondary" style="font-size:11px;padding:4px 12px" onclick="InventoryModule.quickPO('${p.name}',${p.reorderLevel * 2},${p.price})">Pedir ${p.reorderLevel * 2}</button></td></tr>`).join('')}
            </tbody></table></div></div></div>` : ''}
            ${low.length === 0 && near.length === 0 ? `<div class="card animate-card"><div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01 9 11.01"/></svg><p>Todos los productos tienen buen stock. Sin alertas de reorden.</p></div></div>` : ''}
        `;
    },

    quickPO(productName, qty, price) {
        const po = { id: UI.generateId('OC'), vendor: 'Auto-generado', date: UI.today(), amount: qty * price, status: 'pendiente', items: 1 };
        MockData.purchaseOrders.unshift(po);
        UI.showToast(`OC ${po.id} creada para ${qty}x ${productName} (${formatCurrency(po.amount)})`, 'success');
    },

    showAddProductForm() {
        UI.showModal('Agregar Nuevo Producto', `
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Nombre del Producto</label><input type="text" class="form-input" id="prodName" placeholder="Nombre del producto..."></div>
                <div class="form-group"><label class="form-label">SKU</label><input type="text" class="form-input" id="prodSku" placeholder="XX-XXX-000"></div>
            </div>
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Categoría</label><select class="form-select" id="prodCategory"><option>Software</option><option>Hardware</option><option>Servicios</option></select></div>
                <div class="form-group"><label class="form-label">Precio (USD)</label><input type="number" class="form-input" id="prodPrice" placeholder="0.00" step="0.01"></div>
            </div>
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Stock Inicial</label><input type="number" class="form-input" id="prodStock" placeholder="0" value="0"></div>
                <div class="form-group"><label class="form-label">Nivel de Reorden</label><input type="number" class="form-input" id="prodReorder" placeholder="0" value="0"></div>
            </div>
        `, {
            submitLabel: 'Agregar Producto',
            onSubmit: (data) => {
                if (!data.prodName.trim()) { UI.showToast('Por favor ingrese un nombre de producto', 'warning'); return; }
                const prod = { sku: data.prodSku || UI.generateId('PROD'), name: data.prodName, category: data.prodCategory, price: parseFloat(data.prodPrice) || 0, stock: parseInt(data.prodStock) || 0, reorderLevel: parseInt(data.prodReorder) || 0, status: 'activo' };
                MockData.products.push(prod);
                UI.closeModal();
                UI.showToast(`Producto "${prod.name}" agregado al inventario`, 'success');
                this.activeTab = 'products';
                this.render(document.getElementById('pageContent'));
            }
        });
    },

    showNewPOForm() {
        UI.showModal('Nueva Orden de Compra', `
            <div class="form-group"><label class="form-label">Proveedor</label><input type="text" class="form-input" id="poVendor" placeholder="Nombre del proveedor..."></div>
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Fecha</label><input type="date" class="form-input" id="poDate" value="${UI.today()}"></div>
                <div class="form-group"><label class="form-label">Número de Artículos</label><input type="number" class="form-input" id="poItems" placeholder="0" value="1"></div>
            </div>
            <div class="form-group"><label class="form-label">Monto Total (USD)</label><input type="number" class="form-input" id="poAmount" placeholder="0.00" step="0.01"></div>
        `, {
            submitLabel: 'Crear OC',
            onSubmit: (data) => {
                if (!data.poVendor.trim()) { UI.showToast('Por favor ingrese un nombre de proveedor', 'warning'); return; }
                const po = { id: UI.generateId('OC'), vendor: data.poVendor, date: data.poDate, amount: parseFloat(data.poAmount) || 0, status: 'pendiente', items: parseInt(data.poItems) || 1 };
                MockData.purchaseOrders.unshift(po);
                UI.closeModal();
                UI.showToast(`Orden de Compra ${po.id} creada por ${formatCurrency(po.amount)}`, 'success');
                this.activeTab = 'purchase-orders';
                this.render(document.getElementById('pageContent'));
            }
        });
    }
};
