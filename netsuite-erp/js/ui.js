// ========================================================================
// NovaERP — Utilidades UI (Modales, Notificaciones, Exportar, Búsqueda)
// ========================================================================

const UI = {
    // --- Sistema de Modales ---
    showModal(title, bodyHTML, options = {}) {
        this.closeModal();
        const { width = '560px', onSubmit, submitLabel = 'Guardar', cancelLabel = 'Cancelar' } = options;

        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'modalOverlay';

        overlay.innerHTML = `
            <div class="modal" style="max-width: ${width}">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close" id="modalCloseBtn" aria-label="Cerrar">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                    </button>
                </div>
                <div class="modal-body">${bodyHTML}</div>
                ${onSubmit ? `
                    <div class="modal-footer">
                        <button class="btn btn-secondary" id="modalCancelBtn">${cancelLabel}</button>
                        <button class="btn btn-primary" id="modalSubmitBtn">${submitLabel}</button>
                    </div>
                ` : ''}
            </div>
        `;

        document.body.appendChild(overlay);
        requestAnimationFrame(() => overlay.classList.add('open'));

        document.getElementById('modalCloseBtn').addEventListener('click', () => this.closeModal());
        overlay.addEventListener('click', (e) => { if (e.target === overlay) this.closeModal(); });

        if (onSubmit) {
            document.getElementById('modalCancelBtn').addEventListener('click', () => this.closeModal());
            document.getElementById('modalSubmitBtn').addEventListener('click', () => {
                const form = overlay.querySelector('.modal-body');
                const data = this.collectFormData(form);
                onSubmit(data);
            });
        }

        const firstInput = overlay.querySelector('input, select, textarea');
        if (firstInput) setTimeout(() => firstInput.focus(), 200);
    },

    closeModal() {
        const overlay = document.getElementById('modalOverlay');
        if (overlay) {
            overlay.classList.remove('open');
            setTimeout(() => overlay.remove(), 200);
        }
    },

    collectFormData(container) {
        const data = {};
        container.querySelectorAll('input, select, textarea').forEach(el => {
            if (el.id || el.name) {
                const key = el.id || el.name;
                data[key] = el.type === 'checkbox' ? el.checked : el.value;
            }
        });
        return data;
    },

    // --- Sistema de Notificaciones Toast ---
    showToast(message, type = 'success', duration = 3000) {
        let container = document.getElementById('toastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toastContainer';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const icons = {
            success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01 9 11.01"/></svg>',
            error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>',
            info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
            warning: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>'
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" aria-label="Cerrar">×</button>
        `;

        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));

        const dismiss = () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        };

        toast.querySelector('.toast-close').addEventListener('click', dismiss);
        setTimeout(dismiss, duration);
    },

    // --- Exportar CSV ---
    exportCSV(filename, headers, rows) {
        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => {
                const str = String(cell).replace(/"/g, '""');
                return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${str}"` : str;
            }).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);

        this.showToast(`${filename} exportado exitosamente`, 'success');
    },

    // --- Diálogo de Confirmación ---
    confirm(message, onConfirm) {
        this.showModal('Confirmar Acción', `
            <p style="font-size: 14px; color: var(--text-secondary); margin-bottom: 8px">${message}</p>
        `, {
            width: '420px',
            submitLabel: 'Confirmar',
            onSubmit: () => {
                this.closeModal();
                onConfirm();
            }
        });
    },

    // --- Generar IDs ---
    generateId(prefix) {
        const num = Math.floor(Math.random() * 9000) + 1000;
        return `${prefix}-${num}`;
    },

    // --- Fecha de hoy ---
    today() {
        return new Date().toISOString().split('T')[0];
    }
};
