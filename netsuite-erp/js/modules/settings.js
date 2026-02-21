// ========================================================================
// NovaERP — Módulo de Configuración (Interactivo)
// ========================================================================

const SettingsModule = {
    activeSection: 'company',

    render(container) {
        container.innerHTML = this.getHTML();
        this.initMenu();
        this.showSection(this.activeSection);
    },

    getHTML() {
        return `
            <div class="page-header"><div><h1 class="page-title">Configuración</h1><p class="page-subtitle">Configure su perfil de empresa, usuarios y preferencias</p></div></div>
            <div class="settings-grid">
                <div class="card" style="height:fit-content"><div class="card-body">
                    <div class="settings-menu" id="settingsMenu">
                        <div class="settings-menu-item active" data-section="company"><span>🏢</span> Perfil de Empresa</div>
                        <div class="settings-menu-item" data-section="users"><span>👥</span> Gestión de Usuarios</div>
                        <div class="settings-menu-item" data-section="preferences"><span>⚙️</span> Preferencias</div>
                        <div class="settings-menu-item" data-section="integrations"><span>🔗</span> Integraciones</div>
                    </div>
                </div></div>
                <div id="settingsContent"></div>
            </div>
        `;
    },

    initMenu() {
        document.querySelectorAll('#settingsMenu .settings-menu-item').forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('#settingsMenu .settings-menu-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                this.activeSection = item.dataset.section;
                this.showSection(this.activeSection);
            });
        });
    },

    showSection(section) {
        const content = document.getElementById('settingsContent');
        switch (section) {
            case 'company': content.innerHTML = this.renderCompany(); this.initCompanyForm(); break;
            case 'users': content.innerHTML = this.renderUsers(); this.initUserButtons(); break;
            case 'preferences': content.innerHTML = this.renderPreferences(); this.initPreferences(); break;
            case 'integrations': content.innerHTML = this.renderIntegrations(); this.initIntegrationButtons(); break;
        }
    },

    renderCompany() {
        const c = MockData.company;
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Perfil de Empresa</span><button class="btn btn-primary" id="saveCompanyBtn">Guardar Cambios</button></div><div class="card-body">
            <div class="grid-1-1"><div class="form-group"><label class="form-label">Nombre de Empresa</label><input type="text" class="form-input" id="compName" value="${c.name}"></div><div class="form-group"><label class="form-label">ID Fiscal</label><input type="text" class="form-input" id="compTax" value="${c.taxId}"></div></div>
            <div class="form-group"><label class="form-label">Dirección</label><input type="text" class="form-input" id="compAddr" value="${c.address}"></div>
            <div class="grid-1-1"><div class="form-group"><label class="form-label">Ciudad, Estado, CP</label><input type="text" class="form-input" id="compCity" value="${c.city}"></div><div class="form-group"><label class="form-label">Teléfono</label><input type="text" class="form-input" id="compPhone" value="${c.phone}"></div></div>
            <div class="grid-1-1"><div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" id="compEmail" value="${c.email}"></div><div class="form-group"><label class="form-label">Sitio Web</label><input type="url" class="form-input" id="compWeb" value="${c.website}"></div></div>
            <div class="grid-1-1"><div class="form-group"><label class="form-label">Moneda Base</label><select class="form-select" id="compCurrency"><option selected>USD — Dólar Estadounidense</option><option>EUR — Euro</option><option>GBP — Libra Esterlina</option><option>MXN — Peso Mexicano</option><option>ARS — Peso Argentino</option></select></div><div class="form-group"><label class="form-label">Inicio de Año Fiscal</label><select class="form-select" id="compFiscal"><option selected>Enero</option><option>Abril</option><option>Julio</option><option>Octubre</option></select></div></div>
        </div></div>`;
    },

    initCompanyForm() {
        document.getElementById('saveCompanyBtn')?.addEventListener('click', () => {
            MockData.company.name = document.getElementById('compName').value;
            MockData.company.taxId = document.getElementById('compTax').value;
            MockData.company.address = document.getElementById('compAddr').value;
            MockData.company.city = document.getElementById('compCity').value;
            MockData.company.phone = document.getElementById('compPhone').value;
            MockData.company.email = document.getElementById('compEmail').value;
            MockData.company.website = document.getElementById('compWeb').value;
            UI.showToast('Perfil de empresa guardado exitosamente', 'success');
        });
    },

    renderUsers() {
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Gestión de Usuarios</span>
            <button class="btn btn-primary" id="inviteUserBtn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg> Invitar Usuario</button>
        </div><div class="card-body no-padding"><div class="table-wrapper"><table class="data-table"><thead><tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Estado</th><th>Último Acceso</th><th class="text-center">Acciones</th></tr></thead><tbody>
            ${MockData.users.map((u, i) => `<tr>
                <td><div style="display:flex;align-items:center;gap:10px"><div class="user-avatar" style="width:32px;height:32px;font-size:11px">${u.name.split(' ').map(n => n[0]).join('')}</div><strong>${u.name}</strong></div></td>
                <td style="color:var(--text-secondary)">${u.email}</td><td><span class="badge badge-info">${u.role}</span></td><td>${getStatusBadge(u.status)}</td>
                <td style="color:var(--text-tertiary);font-size:12px">${u.lastLogin}</td>
                <td class="text-center">
                    <button class="btn btn-ghost btn-icon edit-user-btn" data-idx="${i}" title="Editar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                </td>
            </tr>`).join('')}
        </tbody></table></div></div></div>`;
    },

    initUserButtons() {
        document.getElementById('inviteUserBtn')?.addEventListener('click', () => this.showInviteUserForm());
        document.querySelectorAll('.edit-user-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                const u = MockData.users[idx];
                UI.showModal('Editar Usuario', `
                    <div class="grid-1-1"><div class="form-group"><label class="form-label">Nombre</label><input type="text" class="form-input" id="editName" value="${u.name}"></div><div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" id="editEmail" value="${u.email}"></div></div>
                    <div class="grid-1-1"><div class="form-group"><label class="form-label">Rol</label><select class="form-select" id="editRole"><option ${u.role === 'Administrador' ? 'selected' : ''}>Administrador</option><option ${u.role === 'Contadora' || u.role === 'Contador' ? 'selected' : ''}>Contador</option><option ${u.role === 'Gerente de Ventas' ? 'selected' : ''}>Gerente de Ventas</option><option ${u.role === 'Gerente de Inventario' ? 'selected' : ''}>Gerente de Inventario</option><option ${u.role === 'Solo Lectura' ? 'selected' : ''}>Solo Lectura</option></select></div><div class="form-group"><label class="form-label">Estado</label><select class="form-select" id="editStatus"><option ${u.status === 'activo' ? 'selected' : ''}>activo</option><option ${u.status === 'inactivo' ? 'selected' : ''}>inactivo</option></select></div></div>
                `, {
                    submitLabel: 'Actualizar Usuario',
                    onSubmit: (data) => {
                        MockData.users[idx].name = data.editName;
                        MockData.users[idx].email = data.editEmail;
                        MockData.users[idx].role = data.editRole;
                        MockData.users[idx].status = data.editStatus;
                        UI.closeModal();
                        UI.showToast(`Usuario "${data.editName}" actualizado`, 'success');
                        this.showSection('users');
                    }
                });
            });
        });
    },

    showInviteUserForm() {
        UI.showModal('Invitar Usuario', `
            <div class="grid-1-1"><div class="form-group"><label class="form-label">Nombre Completo</label><input type="text" class="form-input" id="invName" placeholder="Nombre completo..."></div><div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" id="invEmail" placeholder="usuario@empresa.com"></div></div>
            <div class="form-group"><label class="form-label">Rol</label><select class="form-select" id="invRole"><option>Solo Lectura</option><option>Contador</option><option>Gerente de Ventas</option><option>Gerente de Inventario</option><option>Administrador</option></select></div>
        `, {
            submitLabel: 'Enviar Invitación',
            onSubmit: (data) => {
                if (!data.invName.trim() || !data.invEmail.trim()) { UI.showToast('Por favor complete todos los campos', 'warning'); return; }
                MockData.users.push({ name: data.invName, email: data.invEmail, role: data.invRole, status: 'activo', lastLogin: 'Nunca' });
                UI.closeModal();
                UI.showToast(`Invitación enviada a ${data.invEmail}`, 'success');
                this.showSection('users');
            }
        });
    },

    renderPreferences() {
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Preferencias</span><button class="btn btn-primary" id="savePrefsBtn">Guardar Preferencias</button></div><div class="card-body">
            <div class="settings-section"><h3 class="settings-section-title">Apariencia</h3>
                ${this.prefToggle('Modo Oscuro', 'Cambiar entre temas claro y oscuro', 'prefDark')}
                ${this.prefToggle('Modo Compacto', 'Reducir espaciado para mayor densidad de datos', 'prefCompact')}
                ${this.prefToggle('Barra Lateral Plegada por Defecto', 'Iniciar con la barra lateral plegada', 'prefSidebarCollapsed')}
            </div>
            <div class="settings-section"><h3 class="settings-section-title">Notificaciones</h3>
                ${this.prefToggle('Notificaciones por Email', 'Recibir alertas por email para eventos importantes', 'prefEmailNotif', true)}
                ${this.prefToggle('Alertas de Facturas Vencidas', 'Ser notificado cuando las facturas se vencen', 'prefOverdue', true)}
                ${this.prefToggle('Alertas de Bajo Stock', 'Ser notificado cuando los productos alcanzan el nivel de reorden', 'prefLowStock', true)}
            </div>
            <div class="settings-section"><h3 class="settings-section-title">Regional</h3>
                <div class="grid-1-1"><div class="form-group"><label class="form-label">Idioma</label><select class="form-select" id="prefLang"><option>English (US)</option><option selected>Español</option><option>Français</option><option>Deutsch</option></select></div><div class="form-group"><label class="form-label">Zona Horaria</label><select class="form-select" id="prefTZ"><option>(UTC-08:00) Pacífico</option><option>(UTC-06:00) Central</option><option selected>(UTC-05:00) Este</option><option>(UTC-03:00) Buenos Aires</option><option>(UTC+00:00) UTC</option></select></div></div>
                <div class="grid-1-1"><div class="form-group"><label class="form-label">Formato de Fecha</label><select class="form-select" id="prefDate"><option>MM/DD/AAAA</option><option selected>DD/MM/AAAA</option><option>AAAA-MM-DD</option></select></div><div class="form-group"><label class="form-label">Formato de Número</label><select class="form-select" id="prefNum"><option>1,234.56</option><option selected>1.234,56</option></select></div></div>
            </div>
        </div></div>`;
    },

    prefToggle(label, desc, id, checked = false) {
        return `<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--card-border)"><div><div style="font-weight:500;font-size:14px">${label}</div><div style="font-size:12px;color:var(--text-tertiary)">${desc}</div></div><label class="toggle"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}><span class="toggle-slider"></span></label></div>`;
    },

    initPreferences() {
        document.getElementById('savePrefsBtn')?.addEventListener('click', () => {
            UI.showToast('Preferencias guardadas exitosamente', 'success');
        });
    },

    renderIntegrations() {
        const integrations = [
            { name: 'Stripe', desc: 'Procesamiento de pagos y facturación', status: 'connected', icon: '💳', color: '#635BFF' },
            { name: 'Salesforce', desc: 'Sincronización de datos CRM', status: 'connected', icon: '☁️', color: '#00A1E0' },
            { name: 'QuickBooks', desc: 'Exportación de datos contables', status: 'disconnected', icon: '📊', color: '#2CA01C' },
            { name: 'Slack', desc: 'Notificaciones y alertas del equipo', status: 'connected', icon: '💬', color: '#4A154B' },
            { name: 'Google Workspace', desc: 'Sincronización de calendario y documentos', status: 'disconnected', icon: '📧', color: '#4285F4' },
            { name: 'Zapier', desc: 'Automatizaciones de flujo de trabajo', status: 'disconnected', icon: '⚡', color: '#FF4A00' }
        ];
        return `<div class="card animate-card"><div class="card-header"><span class="card-title">Integraciones</span></div><div class="card-body">
            ${integrations.map((int, i) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--card-border)">
                    <div style="display:flex;align-items:center;gap:16px">
                        <div style="width:44px;height:44px;border-radius:10px;background:${int.color}15;display:flex;align-items:center;justify-content:center;font-size:22px">${int.icon}</div>
                        <div><div style="font-weight:600;font-size:14px">${int.name}</div><div style="font-size:12px;color:var(--text-tertiary)">${int.desc}</div></div>
                    </div>
                    <div style="display:flex;align-items:center;gap:12px">
                        ${int.status === 'connected'
                ? `<span class="badge badge-success">Conectado</span><button class="btn btn-ghost integration-toggle" data-name="${int.name}" data-action="disconnect" style="font-size:12px;color:var(--color-danger)">Desconectar</button>`
                : `<button class="btn btn-secondary integration-toggle" data-name="${int.name}" data-action="connect" style="font-size:12px">Conectar</button>`
            }
                    </div>
                </div>
            `).join('')}
        </div></div>`;
    },

    initIntegrationButtons() {
        document.querySelectorAll('.integration-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                const action = btn.dataset.action;
                if (action === 'connect') {
                    UI.showToast(`${name} conectado exitosamente`, 'success');
                    btn.outerHTML = `<span class="badge badge-success">Conectado</span><button class="btn btn-ghost" style="font-size:12px;color:var(--color-danger)" onclick="UI.showToast('${name} desconectado', 'info'); SettingsModule.showSection('integrations');">Desconectar</button>`;
                } else {
                    UI.confirm(`¿Está seguro que desea desconectar ${name}?`, () => {
                        UI.showToast(`${name} desconectado`, 'info');
                        this.showSection('integrations');
                    });
                }
            });
        });
    }
};
