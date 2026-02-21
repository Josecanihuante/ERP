// ========================================================================
// NovaERP — Módulo CRM (Interactivo)
// ========================================================================

const CRMModule = {
    activeTab: 'customers',

    render(container) {
        container.innerHTML = this.getHTML();
        this.initTabs();
        this.initHeaderButtons();
        this.showTab(this.activeTab);
    },

    getHTML() {
        const totalCustomers = MockData.customers.length;
        const activeCustomers = MockData.customers.filter(c => c.status === 'activo').length;
        const pipelineValue = MockData.pipeline.stages.reduce((sum, s) => sum + s.deals.reduce((ds, d) => ds + d.amount, 0), 0);
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Gestión de Relaciones con Clientes</h1>
                    <p class="page-subtitle">Gestione clientes, seguimiento del pipeline de ventas y monitoree actividades</p>
                </div>
                <div class="page-actions">
                    <button class="btn btn-primary" id="addCustomerBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg>
                        Agregar Cliente
                    </button>
                </div>
            </div>
            <div class="kpi-grid">
                <div class="kpi-card animate-card" style="--kpi-color:#0C6980;--kpi-bg:rgba(12,105,128,0.1)"><div class="kpi-value">${totalCustomers}</div><div class="kpi-label">Clientes Totales</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#10B981;--kpi-bg:rgba(16,185,129,0.1)"><div class="kpi-value">${activeCustomers}</div><div class="kpi-label">Clientes Activos</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#E87722;--kpi-bg:rgba(232,119,34,0.1)"><div class="kpi-value">${formatCurrency(pipelineValue)}</div><div class="kpi-label">Valor del Pipeline</div></div>
                <div class="kpi-card animate-card" style="--kpi-color:#8B5CF6;--kpi-bg:rgba(139,92,246,0.1)"><div class="kpi-value">${MockData.pipeline.stages.reduce((s, st) => s + st.deals.length, 0)}</div><div class="kpi-label">Negocios Abiertos</div></div>
            </div>
            <div class="tabs" id="crmTabs">
                <div class="tab active" data-tab="customers">Clientes</div>
                <div class="tab" data-tab="pipeline">Pipeline de Ventas</div>
                <div class="tab" data-tab="activities">Actividades</div>
            </div>
            <div id="crmTabContent"></div>
        `;
    },

    initHeaderButtons() {
        document.getElementById('addCustomerBtn')?.addEventListener('click', () => this.showAddCustomerForm());
    },

    initTabs() {
        document.querySelectorAll('#crmTabs .tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('#crmTabs .tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.activeTab = tab.dataset.tab;
                this.showTab(this.activeTab);
            });
        });
    },

    showTab(tabName) {
        const content = document.getElementById('crmTabContent');
        switch (tabName) {
            case 'customers': content.innerHTML = this.renderCustomers(); this.initCustomerSearch(); break;
            case 'pipeline': content.innerHTML = this.renderPipeline(); break;
            case 'activities': content.innerHTML = this.renderActivities(); this.initActivityButtons(); break;
        }
    },

    renderCustomers() {
        return `<div class="card animate-card">
            <div class="card-header">
                <span class="card-title">Directorio de Clientes</span>
                <div class="search-box" style="width:240px">
                    <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <input type="text" class="search-input" placeholder="Buscar clientes..." id="customerSearch">
                </div>
            </div>
            <div class="card-body no-padding"><div class="table-wrapper"><table class="data-table" id="customerTable"><thead><tr><th>ID</th><th>Empresa</th><th>Contacto</th><th>Email</th><th class="text-right">Ingresos</th><th>Estado</th><th>Último Pedido</th></tr></thead><tbody>
                ${MockData.customers.map(c => `
                    <tr data-name="${c.name.toLowerCase()} ${c.contact.toLowerCase()}">
                        <td style="color:var(--text-tertiary)">${c.id}</td><td><strong>${c.name}</strong></td><td>${c.contact}</td>
                        <td><a href="mailto:${c.email}" style="color:var(--color-primary)">${c.email}</a></td>
                        <td class="text-right" style="font-weight:600">${formatCurrency(c.totalRevenue)}</td>
                        <td>${getStatusBadge(c.status)}</td><td style="color:var(--text-tertiary)">${c.lastOrder !== '-' ? formatDate(c.lastOrder) : '—'}</td>
                    </tr>
                `).join('')}
            </tbody></table></div></div>
        </div>`;
    },

    initCustomerSearch() {
        const input = document.getElementById('customerSearch');
        if (!input) return;
        input.addEventListener('input', () => {
            const q = input.value.toLowerCase();
            document.querySelectorAll('#customerTable tbody tr').forEach(row => {
                row.style.display = row.dataset.name.includes(q) ? '' : 'none';
            });
        });
    },

    renderPipeline() {
        return `<div class="pipeline">
            ${MockData.pipeline.stages.map(stage => `
                <div class="pipeline-stage animate-card">
                    <div class="pipeline-stage-header" style="--stage-color:${stage.color}">
                        <span class="pipeline-stage-title">${stage.name}</span>
                        <span class="pipeline-stage-count">${stage.deals.length}</span>
                    </div>
                    ${stage.deals.map(deal => `
                        <div class="pipeline-card" onclick="UI.showToast('Abriendo negocio: ${deal.title}', 'info')">
                            <div class="pipeline-card-title">${deal.title}</div>
                            <div class="pipeline-card-amount">${formatCurrency(deal.amount)}</div>
                            <div class="pipeline-card-meta"><span>${deal.contact}</span><span>${deal.daysInStage > 0 ? deal.daysInStage + 'd en etapa' : 'Recién cerrado'}</span></div>
                        </div>
                    `).join('')}
                    <div style="text-align:center;padding:8px;font-size:11px;color:var(--text-tertiary)">Total: ${formatCurrency(stage.deals.reduce((s, d) => s + d.amount, 0))}</div>
                </div>
            `).join('')}
        </div>`;
    },

    renderActivities() {
        return `<div class="card animate-card">
            <div class="card-header">
                <span class="card-title">Actividades Recientes</span>
                <button class="btn btn-secondary" id="logActivityBtn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    Registrar Actividad
                </button>
            </div>
            <div class="card-body" id="activityList">
                ${MockData.activities.map(a => `
                    <div class="activity-item"><div class="activity-dot" style="background:${a.color}"></div><div><div class="activity-text">${a.text}</div><div class="activity-time">${a.time}</div></div></div>
                `).join('')}
            </div>
        </div>`;
    },

    initActivityButtons() {
        document.getElementById('logActivityBtn')?.addEventListener('click', () => this.showLogActivityForm());
    },

    showAddCustomerForm() {
        UI.showModal('Agregar Nuevo Cliente', `
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Nombre de Empresa</label><input type="text" class="form-input" id="custName" placeholder="Nombre de la empresa..."></div>
                <div class="form-group"><label class="form-label">Persona de Contacto</label><input type="text" class="form-input" id="custContact" placeholder="Nombre completo..."></div>
            </div>
            <div class="grid-1-1">
                <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" id="custEmail" placeholder="email@empresa.com"></div>
                <div class="form-group"><label class="form-label">Teléfono</label><input type="tel" class="form-input" id="custPhone" placeholder="(555) 000-0000"></div>
            </div>
            <div class="form-group"><label class="form-label">Estado</label>
                <select class="form-select" id="custStatus"><option value="prospecto">Prospecto</option><option value="activo">Activo</option></select>
            </div>
        `, {
            submitLabel: 'Agregar Cliente',
            onSubmit: (data) => {
                if (!data.custName.trim()) { UI.showToast('Por favor ingrese un nombre de empresa', 'warning'); return; }
                const newCust = { id: UI.generateId('C'), name: data.custName, contact: data.custContact || 'N/A', email: data.custEmail || '', phone: data.custPhone || '', status: data.custStatus, totalRevenue: 0, lastOrder: '-' };
                MockData.customers.push(newCust);
                UI.closeModal();
                UI.showToast(`Cliente "${newCust.name}" agregado exitosamente`, 'success');
                this.activeTab = 'customers';
                this.render(document.getElementById('pageContent'));
            }
        });
    },

    showLogActivityForm() {
        UI.showModal('Registrar Actividad', `
            <div class="form-group"><label class="form-label">Tipo de Actividad</label>
                <select class="form-select" id="actType"><option>Llamada</option><option>Email</option><option>Reunión</option><option>Nota</option><option>Tarea</option></select>
            </div>
            <div class="form-group"><label class="form-label">Cliente Relacionado</label>
                <select class="form-select" id="actCustomer">${MockData.customers.map(c => `<option>${c.name}</option>`).join('')}</select>
            </div>
            <div class="form-group"><label class="form-label">Descripción</label><textarea class="form-textarea" id="actDesc" placeholder="Describa la actividad..." style="min-height:70px"></textarea></div>
        `, {
            submitLabel: 'Registrar Actividad',
            onSubmit: (data) => {
                if (!data.actDesc.trim()) { UI.showToast('Por favor describa la actividad', 'warning'); return; }
                const colors = { Llamada: '#3B82F6', Email: '#10B981', Reunión: '#8B5CF6', Nota: '#E87722', Tarea: '#EF4444' };
                MockData.activities.unshift({ type: data.actType.toLowerCase(), text: `${data.actType} con ${data.actCustomer}: ${data.actDesc}`, time: 'Justo ahora', color: colors[data.actType] || '#3B82F6' });
                UI.closeModal();
                UI.showToast('Actividad registrada exitosamente', 'success');
                this.activeTab = 'activities';
                this.render(document.getElementById('pageContent'));
            }
        });
    }
};
