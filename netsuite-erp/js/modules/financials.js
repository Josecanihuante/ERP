// ========================================================================
// NovaERP — Módulo de Finanzas (Interactivo)
// ========================================================================

const FinancialsModule = {
    charts: [],
    activeTab: 'accounts',

    render(container) {
        this.destroyCharts();
        container.innerHTML = this.getHTML();
        this.initTabs();
        this.initHeaderButtons();
        this.showTab(this.activeTab);
    },

    destroyCharts() { this.charts.forEach(c => c.destroy()); this.charts = []; },

    getHTML() {
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Finanzas</h1>
                    <p class="page-subtitle">Gestione su plan de cuentas, estado de resultados y asientos contables</p>
                </div>
                <div class="page-actions">
                    <button class="btn btn-secondary" id="finExportBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                        Exportar
                    </button>
                    <button class="btn btn-primary" id="newJournalBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                        Nuevo Asiento
                    </button>
                </div>
            </div>
            <div class="kpi-grid">
                <div class="kpi-card animate-card" style="--kpi-color:#10B981;--kpi-bg:rgba(16,185,129,0.1)"><div class="kpi-header"><div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg></div></div><div class="kpi-value">${formatCurrency(3855350)}</div><div class="kpi-label">Ingresos Totales (AFA)</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#EF4444;--kpi-bg:rgba(239,68,68,0.1)"><div class="kpi-header"><div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg></div></div><div class="kpi-value">${formatCurrency(2738100)}</div><div class="kpi-label">Gastos Totales (AFA)</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#0C6980;--kpi-bg:rgba(12,105,128,0.1)"><div class="kpi-header"><div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg></div></div><div class="kpi-value">${formatCurrency(1117250)}</div><div class="kpi-label">Utilidad Neta (AFA)</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#E87722;--kpi-bg:rgba(232,119,34,0.1)"><div class="kpi-header"><div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div></div><div class="kpi-value">${formatCurrency(423150)}</div><div class="kpi-label">Cuentas por Cobrar</div></div>
            </div>
            <div class="tabs" id="financialTabs">
                <div class="tab active" data-tab="accounts">Plan de Cuentas</div>
                <div class="tab" data-tab="income">Estado de Resultados</div>
                <div class="tab" data-tab="balance">Balance General</div>
                <div class="tab" data-tab="journal">Asientos Contables</div>
            </div>
            <div id="financialTabContent"></div>
        `;
    },

    initHeaderButtons() {
        document.getElementById('finExportBtn')?.addEventListener('click', () => {
            const headers = ['Cuenta #', 'Nombre', 'Tipo', 'Saldo'];
            const rows = MockData.accounts.map(a => [a.number, a.name, a.type, a.balance]);
            UI.exportCSV('plan_de_cuentas.csv', headers, rows);
        });
        document.getElementById('newJournalBtn')?.addEventListener('click', () => this.showNewJournalEntry());
    },

    initTabs() {
        document.querySelectorAll('#financialTabs .tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('#financialTabs .tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.activeTab = tab.dataset.tab;
                this.showTab(this.activeTab);
            });
        });
    },

    showTab(tabName) {
        const content = document.getElementById('financialTabContent');
        this.destroyCharts();
        switch (tabName) {
            case 'accounts': content.innerHTML = this.renderAccounts(); break;
            case 'income': content.innerHTML = this.renderIncomeStatement(); this.initIncomeChart(); break;
            case 'balance': content.innerHTML = this.renderBalanceSheet(); break;
            case 'journal': content.innerHTML = this.renderJournalEntries(); this.initJournalButtons(); break;
        }
    },

    renderAccounts() {
        const { accounts } = MockData;
        const types = ['Activo', 'Pasivo', 'Patrimonio', 'Ingreso', 'Gasto'];
        return `<div class="card animate-card"><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>Cuenta #</th><th>Nombre de Cuenta</th><th>Tipo</th><th class="text-right">Saldo</th></tr></thead><tbody>
            ${types.map(type => {
            const ta = accounts.filter(a => a.type === type);
            const sub = ta.reduce((s, a) => s + a.balance, 0);
            return `<tr style="background:var(--content-bg)"><td colspan="3"><strong>${type}</strong></td><td class="text-right"><strong>${formatCurrency(sub)}</strong></td></tr>
                ${ta.map(a => `<tr><td style="padding-left:32px;color:var(--text-tertiary)">${a.number}</td><td>${a.name}</td><td><span class="badge badge-neutral">${a.type}</span></td><td class="text-right" style="font-weight:500">${formatCurrency(a.balance)}</td></tr>`).join('')}`;
        }).join('')}
        </tbody></table></div></div></div>`;
    },

    renderIncomeStatement() {
        const { incomeStatement } = MockData;
        const totalRev = incomeStatement.revenue.reduce((s, r) => s + r.amount, 0);
        const totalExp = incomeStatement.expenses.reduce((s, e) => s + e.amount, 0);
        return `<div class="grid-1-1">
            <div class="card animate-card"><div class="card-header"><span class="card-title">Resumen de P&G</span></div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>Categoría</th><th class="text-right">Monto</th></tr></thead><tbody>
                <tr style="background:var(--content-bg)"><td><strong>Ingresos</strong></td><td></td></tr>
                ${incomeStatement.revenue.map(r => `<tr><td style="padding-left:32px">${r.label}</td><td class="text-right">${formatCurrency(r.amount)}</td></tr>`).join('')}
                <tr style="background:var(--color-success-bg)"><td><strong>Total Ingresos</strong></td><td class="text-right"><strong>${formatCurrency(totalRev)}</strong></td></tr>
                <tr style="background:var(--content-bg)"><td><strong>Gastos</strong></td><td></td></tr>
                ${incomeStatement.expenses.map(e => `<tr><td style="padding-left:32px">${e.label}</td><td class="text-right" style="color:var(--color-danger)">(${formatCurrency(e.amount)})</td></tr>`).join('')}
                <tr style="background:var(--color-danger-bg)"><td><strong>Total Gastos</strong></td><td class="text-right"><strong style="color:var(--color-danger)">(${formatCurrency(totalExp)})</strong></td></tr>
                <tr style="background:var(--color-primary-subtle);border-top:2px solid var(--color-primary)"><td><strong style="color:var(--color-primary)">Utilidad Neta</strong></td><td class="text-right"><strong style="color:var(--color-primary)">${formatCurrency(totalRev - totalExp)}</strong></td></tr>
            </tbody></table></div></div></div>
            <div class="card animate-card"><div class="card-header"><span class="card-title">Ingresos vs Gastos</span></div><div class="card-body"><div class="chart-container"><canvas id="incomeChart"></canvas></div></div></div>
        </div>`;
    },

    initIncomeChart() {
        const ctx = document.getElementById('incomeChart');
        if (!ctx) return;
        const { revenueData } = MockData;
        this.charts.push(new Chart(ctx, {
            type: 'bar',
            data: {
                labels: revenueData.labels, datasets: [
                    { label: 'Ingresos', data: revenueData.datasets.thisYear, backgroundColor: 'rgba(12,105,128,0.7)', borderRadius: 4 },
                    { label: 'Gastos', data: revenueData.datasets.thisYear.map(v => v * 0.71), backgroundColor: 'rgba(239,68,68,0.5)', borderRadius: 4 }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', align: 'end', labels: { boxWidth: 12, font: { size: 11, family: 'Inter' } } }, tooltip: { backgroundColor: '#1B2838', padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}` } } }, scales: { x: { grid: { display: false } }, y: { grid: { color: '#F4F6F9' }, ticks: { callback: v => '$' + (v / 1e6).toFixed(1) + 'M' }, border: { display: false } } } }
        }));
    },

    renderBalanceSheet() {
        const { accounts } = MockData;
        const a = accounts.filter(x => x.type === 'Activo'), l = accounts.filter(x => x.type === 'Pasivo'), e = accounts.filter(x => x.type === 'Patrimonio');
        const ta = a.reduce((s, x) => s + x.balance, 0), tl = l.reduce((s, x) => s + x.balance, 0), te = e.reduce((s, x) => s + x.balance, 0);
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Balance General — Al 21 de Feb, 2026</span></div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>Cuenta</th><th class="text-right">Saldo</th></tr></thead><tbody>
            <tr style="background:var(--content-bg)"><td><strong>Activos</strong></td><td></td></tr>
            ${a.map(x => `<tr><td style="padding-left:32px">${x.name}</td><td class="text-right">${formatCurrency(x.balance)}</td></tr>`).join('')}
            <tr style="background:var(--color-info-bg)"><td><strong>Total Activos</strong></td><td class="text-right"><strong>${formatCurrency(ta)}</strong></td></tr>
            <tr style="background:var(--content-bg)"><td><strong>Pasivos</strong></td><td></td></tr>
            ${l.map(x => `<tr><td style="padding-left:32px">${x.name}</td><td class="text-right">${formatCurrency(x.balance)}</td></tr>`).join('')}
            <tr style="background:var(--color-warning-bg)"><td><strong>Total Pasivos</strong></td><td class="text-right"><strong>${formatCurrency(tl)}</strong></td></tr>
            <tr style="background:var(--content-bg)"><td><strong>Patrimonio</strong></td><td></td></tr>
            ${e.map(x => `<tr><td style="padding-left:32px">${x.name}</td><td class="text-right">${formatCurrency(x.balance)}</td></tr>`).join('')}
            <tr style="background:var(--color-success-bg)"><td><strong>Total Patrimonio</strong></td><td class="text-right"><strong>${formatCurrency(te)}</strong></td></tr>
            <tr style="background:var(--color-primary-subtle);border-top:2px solid var(--color-primary)"><td><strong>Total P+P</strong></td><td class="text-right"><strong style="color:var(--color-primary)">${formatCurrency(tl + te)}</strong></td></tr>
        </tbody></table></div></div></div>`;
    },

    renderJournalEntries() {
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Asientos Contables</span>
            <button class="btn btn-primary" id="newJEBtn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg> Nuevo Asiento</button>
        </div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>ID</th><th>Fecha</th><th>Descripción</th><th class="text-right">Débito</th><th class="text-right">Crédito</th><th>Estado</th></tr></thead><tbody>
            ${MockData.journalEntries.map(e => `<tr><td><strong>${e.id}</strong></td><td style="color:var(--text-tertiary)">${formatDate(e.date)}</td><td>${e.description}</td><td class="text-right">${formatCurrency(e.debit)}</td><td class="text-right">${formatCurrency(e.credit)}</td><td>${getStatusBadge(e.status)}</td></tr>`).join('')}
        </tbody></table></div></div></div>`;
    },

    initJournalButtons() {
        document.getElementById('newJEBtn')?.addEventListener('click', () => this.showNewJournalEntry());
    },

    showNewJournalEntry() {
        UI.showModal('Nuevo Asiento Contable', `
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Fecha</label><input type="date" class="form-input" id="jeDate" value="${UI.today()}"></div>
                <div class="form-group"><label class="form-label">Estado</label><select class="form-select" id="jeStatus"><option>borrador</option><option>pendiente</option><option>registrado</option></select></div>
            </div>
            <div class="form-group"><label class="form-label">Descripción</label><input type="text" class="form-input" id="jeDesc" placeholder="Ingrese descripción..."></div>
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Monto Débito</label><input type="number" class="form-input" id="jeDebit" placeholder="0.00" step="0.01"></div>
                <div class="form-group"><label class="form-label">Monto Crédito</label><input type="number" class="form-input" id="jeCredit" placeholder="0.00" step="0.01"></div>
            </div>
        `, {
            submitLabel: 'Crear Asiento',
            onSubmit: (data) => {
                if (!data.jeDesc.trim()) { UI.showToast('Por favor ingrese una descripción', 'warning'); return; }
                const debit = parseFloat(data.jeDebit) || 0;
                const credit = parseFloat(data.jeCredit) || 0;
                if (debit !== credit) { UI.showToast('El Débito y el Crédito deben ser iguales', 'error'); return; }
                const entry = { id: UI.generateId('AC'), date: data.jeDate, description: data.jeDesc, debit, credit, status: data.jeStatus };
                MockData.journalEntries.unshift(entry);
                UI.closeModal();
                UI.showToast(`Asiento Contable ${entry.id} creado`, 'success');
                this.activeTab = 'journal';
                this.render(document.getElementById('pageContent'));
            }
        });
    }
};
