// ========================================================================
// NovaERP — Módulo de Informes (Interactivo)
// ========================================================================

const ReportsModule = {
    charts: [],
    activeCategory: 'all',

    render(container) {
        this.destroyCharts();
        container.innerHTML = this.getHTML();
        this.initFilters();
        this.initCharts();
        this.initButtons();
    },

    destroyCharts() { this.charts.forEach(c => c.destroy()); this.charts = []; },

    getHTML() {
        const { reports } = MockData;
        const categories = ['all', ...new Set(reports.map(r => r.category))];
        const catLabels = { 'all': 'Todos', 'Financiero': 'Financiero', 'Ventas': 'Ventas', 'Inventario': 'Inventario', 'Marketing': 'Marketing', 'RRHH': 'RRHH', 'Impuestos': 'Impuestos' };
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Informes y Analítica</h1>
                    <p class="page-subtitle">Genere, visualice y exporte informes de negocio</p>
                </div>
                <div class="page-actions">
                    <button class="btn btn-secondary" id="scheduleReportBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/></svg>
                        Programar Informe
                    </button>
                    <button class="btn btn-primary" id="customReportBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                        Informe Personalizado
                    </button>
                </div>
            </div>

            <div class="card animate-card" style="margin-bottom:var(--space-lg)">
                <div class="card-body" style="display:flex;align-items:center;gap:var(--space-lg);flex-wrap:wrap">
                    <div class="form-group" style="margin-bottom:0;flex:1;min-width:160px"><label class="form-label">Período</label>
                        <select class="form-select" id="reportPeriod"><option>Este Mes</option><option>Mes Anterior</option><option>Este Trimestre</option><option>Trimestre Anterior</option><option selected>Año a la Fecha</option><option>Año Anterior</option><option>Rango Personalizado</option></select>
                    </div>
                    <div class="form-group" style="margin-bottom:0;flex:1;min-width:160px"><label class="form-label">Desde</label><input type="date" class="form-input" id="reportFrom" value="2026-01-01"></div>
                    <div class="form-group" style="margin-bottom:0;flex:1;min-width:160px"><label class="form-label">Hasta</label><input type="date" class="form-input" id="reportTo" value="2026-02-21"></div>
                    <div style="align-self:flex-end"><button class="btn btn-primary" id="applyDateBtn">Aplicar</button></div>
                </div>
            </div>

            <div class="grid-1-1" style="margin-bottom:var(--space-lg)">
                <div class="card animate-card"><div class="card-header"><span class="card-title">Tendencia de Flujo de Efectivo</span></div><div class="card-body"><div class="chart-container"><canvas id="cashFlowChart"></canvas></div></div></div>
                <div class="card animate-card"><div class="card-header"><span class="card-title">Ingresos por Cliente (Top 6)</span></div><div class="card-body"><div class="chart-container"><canvas id="customerRevenueChart"></canvas></div></div></div>
            </div>

            <div class="card animate-card">
                <div class="card-header">
                    <span class="card-title">Catálogo de Informes</span>
                    <div style="display:flex;gap:4px;flex-wrap:wrap">
                        ${categories.map(cat => `<button class="btn ${cat === this.activeCategory ? 'btn-primary' : 'btn-ghost'} report-filter" data-cat="${cat}">${catLabels[cat] || cat}</button>`).join('')}
                    </div>
                </div>
                <div class="card-body" id="reportList">${this.renderReportList(reports)}</div>
            </div>
        `;
    },

    renderReportList(reports) {
        const iconColors = { Financiero: { bg: 'rgba(12,105,128,0.1)', color: '#0C6980' }, Ventas: { bg: 'rgba(232,119,34,0.1)', color: '#E87722' }, Inventario: { bg: 'rgba(139,92,246,0.1)', color: '#8B5CF6' }, Marketing: { bg: 'rgba(16,185,129,0.1)', color: '#10B981' }, RRHH: { bg: 'rgba(59,130,246,0.1)', color: '#3B82F6' }, Impuestos: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444' } };
        const filtered = this.activeCategory === 'all' ? reports : reports.filter(r => r.category === this.activeCategory);
        return filtered.map((r, i) => {
            const colors = iconColors[r.category] || iconColors.Financiero;
            return `<div class="report-card">
                <div class="report-icon" style="background:${colors.bg}"><svg viewBox="0 0 24 24" fill="none" stroke="${colors.color}" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg></div>
                <div><div class="report-name">${r.name}</div><div class="report-desc">${r.description} · <span class="badge badge-neutral">${r.category}</span></div></div>
                <div class="report-actions">
                    <button class="btn btn-ghost btn-icon run-report-btn" data-rpt="${r.name}" title="Ejecutar Informe"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg></button>
                    <button class="btn btn-ghost btn-icon export-report-btn" data-rpt="${r.name}" data-cat="${r.category}" title="Exportar CSV"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg></button>
                </div>
            </div>`;
        }).join('');
    },

    initFilters() {
        document.querySelectorAll('.report-filter').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.report-filter').forEach(b => { b.classList.remove('btn-primary'); b.classList.add('btn-ghost'); });
                btn.classList.remove('btn-ghost'); btn.classList.add('btn-primary');
                this.activeCategory = btn.dataset.cat;
                document.getElementById('reportList').innerHTML = this.renderReportList(MockData.reports);
                this.initReportButtons();
            });
        });
    },

    initButtons() {
        document.getElementById('applyDateBtn')?.addEventListener('click', () => {
            const from = document.getElementById('reportFrom').value;
            const to = document.getElementById('reportTo').value;
            UI.showToast(`Filtro de fecha aplicado: ${formatDate(from)} — ${formatDate(to)}`, 'info');
        });

        document.getElementById('scheduleReportBtn')?.addEventListener('click', () => {
            UI.showModal('Programar Informe', `
                <div class="form-group"><label class="form-label">Informe</label>
                    <select class="form-select" id="schedReport">${MockData.reports.map(r => `<option>${r.name}</option>`).join('')}</select>
                </div>
                <div class="grid-1-1">
                    <div class="form-group"><label class="form-label">Frecuencia</label><select class="form-select" id="schedFreq"><option>Diario</option><option>Semanal</option><option selected>Mensual</option><option>Trimestral</option></select></div>
                    <div class="form-group"><label class="form-label">Enviar A</label><input type="email" class="form-input" id="schedEmail" value="${MockData.company.email}"></div>
                </div>
            `, {
                submitLabel: 'Programar',
                onSubmit: (data) => { UI.closeModal(); UI.showToast(`"${data.schedReport}" programado ${data.schedFreq.toLowerCase()} a ${data.schedEmail}`, 'success'); }
            });
        });

        document.getElementById('customReportBtn')?.addEventListener('click', () => {
            UI.showModal('Constructor de Informe Personalizado', `
                <div class="form-group"><label class="form-label">Nombre del Informe</label><input type="text" class="form-input" id="crName" placeholder="Mi Informe Personalizado"></div>
                <div class="form-group"><label class="form-label">Fuente de Datos</label><select class="form-select" id="crSource"><option>Transacciones</option><option>Clientes</option><option>Productos</option><option>Cuentas</option><option>Asientos Contables</option></select></div>
                <div class="grid-1-1">
                    <div class="form-group"><label class="form-label">Tipo de Gráfico</label><select class="form-select" id="crChart"><option>Barras</option><option>Línea</option><option>Circular</option><option>Solo Tabla</option></select></div>
                    <div class="form-group"><label class="form-label">Categoría</label><select class="form-select" id="crCategory"><option>Financiero</option><option>Ventas</option><option>Inventario</option><option>Marketing</option></select></div>
                </div>
            `, {
                submitLabel: 'Crear Informe',
                onSubmit: (data) => {
                    if (!data.crName.trim()) { UI.showToast('Por favor ingrese un nombre de informe', 'warning'); return; }
                    MockData.reports.push({ name: data.crName, category: data.crCategory, description: `Informe personalizado desde ${data.crSource}`, icon: 'dollar' });
                    UI.closeModal();
                    UI.showToast(`Informe personalizado "${data.crName}" creado`, 'success');
                    this.render(document.getElementById('pageContent'));
                }
            });
        });

        this.initReportButtons();
    },

    initReportButtons() {
        document.querySelectorAll('.run-report-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const name = btn.dataset.rpt;
                UI.showToast(`Ejecutando "${name}"... ¡Informe generado exitosamente!`, 'success');
            });
        });
        document.querySelectorAll('.export-report-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const name = btn.dataset.rpt;
                const cat = btn.dataset.cat;
                let headers, rows;
                if (cat === 'Financiero') {
                    headers = ['Cuenta', 'Tipo', 'Saldo'];
                    rows = MockData.accounts.map(a => [a.name, a.type, a.balance]);
                } else if (cat === 'Ventas') {
                    headers = ['Cliente', 'Ingresos', 'Estado'];
                    rows = MockData.customers.map(c => [c.name, c.totalRevenue, c.status]);
                } else if (cat === 'Inventario') {
                    headers = ['SKU', 'Producto', 'Stock', 'Precio'];
                    rows = MockData.products.map(p => [p.sku, p.name, p.stock, p.price]);
                } else {
                    headers = ['Elemento', 'Valor'];
                    rows = [['Ejemplo', 'Datos']];
                }
                UI.exportCSV(`${name.toLowerCase().replace(/\s+/g, '_')}.csv`, headers, rows);
            });
        });
    },

    initCharts() {
        const { reportChartData } = MockData;
        const cfCtx = document.getElementById('cashFlowChart');
        if (cfCtx) {
            this.charts.push(new Chart(cfCtx, {
                type: 'bar',
                data: {
                    labels: reportChartData.cashFlow.labels, datasets: [
                        { label: 'Operación', data: reportChartData.cashFlow.operating, backgroundColor: 'rgba(12,105,128,0.7)', borderRadius: 4 },
                        { label: 'Inversión', data: reportChartData.cashFlow.investing, backgroundColor: 'rgba(239,68,68,0.5)', borderRadius: 4 },
                        { label: 'Financiamiento', data: reportChartData.cashFlow.financing, backgroundColor: 'rgba(139,92,246,0.5)', borderRadius: 4 }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', align: 'end', labels: { boxWidth: 10, font: { size: 11, family: 'Inter' } } }, tooltip: { backgroundColor: '#1B2838', padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}` } } }, scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, grid: { color: '#F4F6F9' }, ticks: { callback: v => '$' + (v / 1000).toFixed(0) + 'K' }, border: { display: false } } } }
            }));
        }
        const crCtx = document.getElementById('customerRevenueChart');
        if (crCtx) {
            this.charts.push(new Chart(crCtx, {
                type: 'bar',
                data: { labels: reportChartData.salesByCustomer.labels, datasets: [{ label: 'Ingresos', data: reportChartData.salesByCustomer.data, backgroundColor: ['#0C6980', '#E87722', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444'], borderRadius: 6 }] },
                options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1B2838', padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` Ingresos: ${formatCurrency(ctx.parsed.x)}` } } }, scales: { x: { grid: { color: '#F4F6F9' }, ticks: { callback: v => '$' + (v / 1e6).toFixed(1) + 'M' }, border: { display: false } }, y: { grid: { display: false } } } }
            }));
        }
    }
};
