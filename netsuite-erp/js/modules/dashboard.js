// ========================================================================
// NovaERP — Módulo de Panel (Interactivo)
// ========================================================================

const DashboardModule = {
    charts: [],

    render(container) {
        this.destroyCharts();
        container.innerHTML = this.getHTML();
        this.initCharts();
        this.initInteractions();
    },

    destroyCharts() { this.charts.forEach(c => c.destroy()); this.charts = []; },

    getHTML() {
        const { kpis, transactions, tasks } = MockData;
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Panel de Control</h1>
                    <p class="page-subtitle">Bienvenido de nuevo, Juan. Esto es lo que está pasando hoy.</p>
                </div>
                <div class="page-actions">
                    <button class="btn btn-secondary" id="dashExportBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                        Exportar
                    </button>
                    <button class="btn btn-primary" id="newTransactionBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                        Nueva Transacción
                    </button>
                </div>
            </div>

            <div class="kpi-grid">
                <div class="kpi-card animate-card" style="--kpi-color: #0C6980; --kpi-bg: rgba(12,105,128,0.1)">
                    <div class="kpi-header">
                        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg></div>
                        <span class="kpi-trend ${kpis.revenue.change >= 0 ? 'up' : 'down'}">${kpis.revenue.change >= 0 ? '↑' : '↓'} ${Math.abs(kpis.revenue.change)}%</span>
                    </div>
                    <div class="kpi-value">${formatCurrency(kpis.revenue.value)}</div>
                    <div class="kpi-label">Ingresos Totales ${kpis.revenue.period}</div>
                </div>
                <div class="kpi-card animate-card" style="--kpi-color: #E87722; --kpi-bg: rgba(232,119,34,0.1)">
                    <div class="kpi-header">
                        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg></div>
                        <span class="kpi-trend ${kpis.orders.change >= 0 ? 'up' : 'down'}">${kpis.orders.change >= 0 ? '↑' : '↓'} ${Math.abs(kpis.orders.change)}%</span>
                    </div>
                    <div class="kpi-value">${formatNumber(kpis.orders.value)}</div>
                    <div class="kpi-label">Pedidos Totales ${kpis.orders.period}</div>
                </div>
                <div class="kpi-card animate-card" style="--kpi-color: #10B981; --kpi-bg: rgba(16,185,129,0.1)">
                    <div class="kpi-header">
                        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg></div>
                        <span class="kpi-trend ${kpis.customers.change >= 0 ? 'up' : 'down'}">${kpis.customers.change >= 0 ? '↑' : '↓'} ${Math.abs(kpis.customers.change)}%</span>
                    </div>
                    <div class="kpi-value">${formatNumber(kpis.customers.value)}</div>
                    <div class="kpi-label">Clientes Activos ${kpis.customers.period}</div>
                </div>
                <div class="kpi-card animate-card" style="--kpi-color: #8B5CF6; --kpi-bg: rgba(139,92,246,0.1)">
                    <div class="kpi-header">
                        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg></div>
                        <span class="kpi-trend ${kpis.profitMargin.change >= 0 ? 'up' : 'down'}">${kpis.profitMargin.change >= 0 ? '↑' : '↓'} ${Math.abs(kpis.profitMargin.change)}%</span>
                    </div>
                    <div class="kpi-value">${kpis.profitMargin.value}%</div>
                    <div class="kpi-label">Margen de Ganancia ${kpis.profitMargin.period}</div>
                </div>
            </div>

            <div class="grid-2-1" style="margin-bottom: var(--space-lg)">
                <div class="card animate-card">
                    <div class="card-header"><span class="card-title">Resumen de Ingresos</span></div>
                    <div class="card-body"><div class="chart-container"><canvas id="revenueChart"></canvas></div></div>
                </div>
                <div class="card animate-card">
                    <div class="card-header"><span class="card-title">Ventas por Categoría</span></div>
                    <div class="card-body"><div class="chart-container"><canvas id="categoryChart"></canvas></div></div>
                </div>
            </div>

            <div class="grid-2-1">
                <div class="card animate-card">
                    <div class="card-header">
                        <span class="card-title">Transacciones Recientes</span>
                        <button class="btn btn-ghost" id="viewAllTransBtn">Ver Todas →</button>
                    </div>
                    <div class="card-body no-padding"><div class="table-wrapper"><table class="data-table">
                        <thead><tr><th>ID</th><th>Cliente</th><th>Tipo</th><th class="text-right">Monto</th><th>Estado</th><th>Fecha</th></tr></thead>
                        <tbody>${transactions.slice(0, 6).map(t => `
                            <tr><td><strong>${t.id}</strong></td><td>${t.customer}</td><td>${t.type}</td>
                            <td class="text-right" style="font-weight:600;${t.amount < 0 ? 'color:var(--color-danger)' : ''}">${formatCurrency(t.amount)}</td>
                            <td>${getStatusBadge(t.status)}</td><td style="color:var(--text-tertiary)">${formatDate(t.date)}</td></tr>
                        `).join('')}</tbody>
                    </table></div></div>
                </div>
                <div class="card animate-card">
                    <div class="card-header">
                        <span class="card-title">Tareas y Recordatorios</span>
                        <button class="btn btn-ghost" id="addTaskBtn">+ Agregar</button>
                    </div>
                    <div class="card-body" id="taskList">
                        ${tasks.map((t, i) => `
                            <div class="task-item" data-index="${i}">
                                <div class="task-checkbox" data-idx="${i}"></div>
                                <span class="task-text">${t.text}</span>
                                <span class="task-due ${t.overdue ? 'overdue' : ''}">${formatDate(t.due)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="card animate-card" style="margin-top: var(--space-lg)">
                <div class="card-header"><span class="card-title">Acciones Rápidas</span></div>
                <div class="card-body"><div class="quick-actions">
                    <div class="quick-action" id="qaNewInvoice"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg><span>Nueva Factura</span></div>
                    <div class="quick-action" id="qaAddCustomer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg><span>Agregar Cliente</span></div>
                    <div class="quick-action" id="qaPurchaseOrder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg><span>Orden de Compra</span></div>
                    <div class="quick-action" id="qaRunReport"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg><span>Generar Informe</span></div>
                    <div class="quick-action" id="qaJournalEntry"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg><span>Asiento Contable</span></div>
                </div></div>
            </div>
        `;
    },

    initCharts() {
        const { revenueData, salesByCategory } = MockData;
        const revenueCtx = document.getElementById('revenueChart');
        if (revenueCtx) {
            this.charts.push(new Chart(revenueCtx, {
                type: 'line',
                data: {
                    labels: revenueData.labels, datasets: [
                        { label: 'Este Año', data: revenueData.datasets.thisYear, borderColor: '#0C6980', backgroundColor: 'rgba(12,105,128,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointBackgroundColor: '#0C6980', pointRadius: 3, pointHoverRadius: 6 },
                        { label: 'Año Anterior', data: revenueData.datasets.lastYear, borderColor: '#E8ECF0', backgroundColor: 'transparent', borderDash: [5, 5], tension: 0.4, borderWidth: 1.5, pointRadius: 0, pointHoverRadius: 4 }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 12, padding: 16, font: { size: 11, family: 'Inter' } } }, tooltip: { backgroundColor: '#1B2838', titleFont: { family: 'Inter', size: 12 }, bodyFont: { family: 'Inter', size: 11 }, padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}` } } }, scales: { x: { grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' }, color: '#8C9BB0' } }, y: { grid: { color: '#F4F6F9' }, ticks: { font: { size: 11, family: 'Inter' }, color: '#8C9BB0', callback: v => '$' + (v / 1e6).toFixed(1) + 'M' }, border: { display: false } } }, interaction: { intersect: false, mode: 'index' } }
            }));
        }
        const catCtx = document.getElementById('categoryChart');
        if (catCtx) {
            this.charts.push(new Chart(catCtx, {
                type: 'doughnut',
                data: { labels: salesByCategory.labels, datasets: [{ data: salesByCategory.data, backgroundColor: salesByCategory.colors, borderWidth: 0, hoverOffset: 6 }] },
                options: { responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom', labels: { padding: 16, font: { size: 11, family: 'Inter' }, boxWidth: 10, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#1B2838', titleFont: { family: 'Inter', size: 12 }, bodyFont: { family: 'Inter', size: 11 }, padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` } } } }
            }));
        }
    },

    initInteractions() {
        document.getElementById('newTransactionBtn')?.addEventListener('click', () => this.showNewTransactionForm());
        document.getElementById('dashExportBtn')?.addEventListener('click', () => {
            const headers = ['ID', 'Cliente', 'Tipo', 'Monto', 'Estado', 'Fecha'];
            const rows = MockData.transactions.map(t => [t.id, t.customer, t.type, t.amount, t.status, t.date]);
            UI.exportCSV('transacciones_panel.csv', headers, rows);
        });
        document.getElementById('viewAllTransBtn')?.addEventListener('click', () => { window.location.hash = 'financials'; });
        document.getElementById('addTaskBtn')?.addEventListener('click', () => this.showAddTaskForm());
        document.querySelectorAll('.task-checkbox').forEach(cb => {
            cb.addEventListener('click', function () {
                this.classList.toggle('checked');
                const text = this.nextElementSibling;
                if (this.classList.contains('checked')) {
                    text.style.textDecoration = 'line-through'; text.style.color = 'var(--text-tertiary)';
                    UI.showToast('¡Tarea completada!', 'success');
                } else { text.style.textDecoration = ''; text.style.color = ''; }
            });
        });
        document.getElementById('qaNewInvoice')?.addEventListener('click', () => this.showNewTransactionForm());
        document.getElementById('qaAddCustomer')?.addEventListener('click', () => { window.location.hash = 'crm'; setTimeout(() => CRMModule.showAddCustomerForm(), 300); });
        document.getElementById('qaPurchaseOrder')?.addEventListener('click', () => { window.location.hash = 'inventory'; });
        document.getElementById('qaRunReport')?.addEventListener('click', () => { window.location.hash = 'reports'; });
        document.getElementById('qaJournalEntry')?.addEventListener('click', () => { window.location.hash = 'financials'; });
    },

    showNewTransactionForm() {
        UI.showModal('Nueva Transacción', `
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Tipo de Transacción</label><select class="form-select" id="txnType"><option>Factura</option><option>Orden de Compra</option><option>Nota de Crédito</option><option>Pago</option></select></div>
                <div class="form-group"><label class="form-label">Fecha</label><input type="date" class="form-input" id="txnDate" value="${UI.today()}"></div>
            </div>
            <div class="form-group"><label class="form-label">Cliente</label><select class="form-select" id="txnCustomer">${MockData.customers.map(c => `<option>${c.name}</option>`).join('')}</select></div>
            <div class="form-group"><label class="form-label">Monto (USD)</label><input type="number" class="form-input" id="txnAmount" placeholder="0.00" step="0.01"></div>
            <div class="form-group"><label class="form-label">Descripción</label><textarea class="form-textarea" id="txnDesc" placeholder="Descripción de la transacción..." style="min-height:70px"></textarea></div>
        `, {
            submitLabel: 'Crear Transacción',
            onSubmit: (data) => {
                const newTxn = { id: UI.generateId('FAC'), customer: data.txnCustomer, type: data.txnType, amount: parseFloat(data.txnAmount) || 0, status: 'pendiente', date: data.txnDate };
                MockData.transactions.unshift(newTxn);
                UI.closeModal();
                UI.showToast(`Transacción ${newTxn.id} creada por ${formatCurrency(newTxn.amount)}`, 'success');
                this.render(document.getElementById('pageContent'));
            }
        });
    },

    showAddTaskForm() {
        UI.showModal('Agregar Nueva Tarea', `
            <div class="form-group"><label class="form-label">Descripción de la Tarea</label><input type="text" class="form-input" id="taskText" placeholder="Ingrese descripción de la tarea..."></div>
            <div class="form-group"><label class="form-label">Fecha de Vencimiento</label><input type="date" class="form-input" id="taskDue" value="${UI.today()}"></div>
        `, {
            submitLabel: 'Agregar Tarea',
            onSubmit: (data) => {
                if (!data.taskText.trim()) { UI.showToast('Por favor ingrese una descripción', 'warning'); return; }
                MockData.tasks.unshift({ text: data.taskText, due: data.taskDue, overdue: false });
                UI.closeModal();
                UI.showToast('Tarea agregada exitosamente', 'success');
                this.render(document.getElementById('pageContent'));
            }
        });
    }
};
