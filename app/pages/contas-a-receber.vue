<template>
  <div class="page-receivables">
    <p class="page-description">Gerenciamento de contas a receber e alugueis.</p>

    <div class="summary-row">
      <div class="summary-item">
        <span class="summary-label">Total a Receber</span>
        <span class="summary-value">{{ formatCurrency(184750) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Recebido este Mes</span>
        <span class="summary-value summary-value--success">{{ formatCurrency(142300) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Pendente</span>
        <span class="summary-value summary-value--warning">{{ formatCurrency(28450) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Atrasado</span>
        <span class="summary-value summary-value--danger">{{ formatCurrency(14000) }}</span>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Lancamentos</h3>
        <div class="card-filters">
          <button class="filter-btn filter-btn--active">Todos</button>
          <button class="filter-btn">Pagos</button>
          <button class="filter-btn">Pendentes</button>
          <button class="filter-btn">Atrasados</button>
        </div>
      </div>
      <div class="card-body">
        <table class="data-table" role="table">
          <thead>
            <tr>
              <th scope="col">Imovel</th>
              <th scope="col">Inquilino</th>
              <th scope="col">Vencimento</th>
              <th scope="col">Valor</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in receivables" :key="item.id">
              <td class="cell-primary">{{ item.property }}</td>
              <td>{{ item.tenant }}</td>
              <td>{{ item.dueDate }}</td>
              <td class="cell-number">{{ formatCurrency(item.amount) }}</td>
              <td><span class="badge" :class="`badge--${item.statusType}`">{{ item.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { formatCurrency } = useFinance()

const receivables = [
  { id: 1, property: 'Apt 301 - Ed. Aurora', tenant: 'Maria Silva', dueDate: '05/03/2026', amount: 2800, status: 'Pago', statusType: 'success' },
  { id: 2, property: 'Sala 12 - Centro Emp.', tenant: 'Tech Solutions Ltda', dueDate: '10/03/2026', amount: 5400, status: 'Pago', statusType: 'success' },
  { id: 3, property: 'Casa 7 - Cond. Verde', tenant: 'Joao Santos', dueDate: '15/03/2026', amount: 3200, status: 'Pendente', statusType: 'warning' },
  { id: 4, property: 'Apt 502 - Ed. Sol', tenant: 'Ana Oliveira', dueDate: '01/03/2026', amount: 1950, status: 'Atrasado', statusType: 'danger' },
  { id: 5, property: 'Loja 3 - Shopping Sul', tenant: 'Moda Express', dueDate: '08/03/2026', amount: 8900, status: 'Pago', statusType: 'success' },
  { id: 6, property: 'Apt 1201 - Ed. Panorama', tenant: 'Carlos Ferreira', dueDate: '12/03/2026', amount: 4500, status: 'Pendente', statusType: 'warning' },
  { id: 7, property: 'Sala 5 - Ed. Business', tenant: 'Contabiliza ME', dueDate: '20/03/2026', amount: 3100, status: 'Pendente', statusType: 'warning' },
  { id: 8, property: 'Galpao Industrial', tenant: 'Logistica Norte', dueDate: '28/02/2026', amount: 12050, status: 'Atrasado', statusType: 'danger' },
]
</script>

<style scoped>
.page-description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

.summary-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
}

.summary-item {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-5) var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.summary-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  font-weight: var(--font-weight-medium);
}

.summary-value {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
}

.summary-value--success { color: var(--color-success); }
.summary-value--warning { color: var(--color-warning); }
.summary-value--danger { color: var(--color-danger); }

.card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-5) var(--spacing-6);
  border-bottom: 1px solid var(--color-border);
}

.card-title {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
}

.card-filters {
  display: flex;
  gap: var(--spacing-2);
}

.filter-btn {
  padding: var(--spacing-2) var(--spacing-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-family: var(--font-family);
}

.filter-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.filter-btn--active {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-text-inverse);
}

.card-body { padding: 0; }

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  text-align: left;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: var(--spacing-3) var(--spacing-6);
  background: var(--color-bg);
}

.data-table td {
  padding: var(--spacing-4) var(--spacing-6);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border-light);
}

.data-table tr:last-child td { border-bottom: none; }
.data-table tr:hover td { background: var(--color-surface-hover); }

.cell-primary {
  color: var(--color-text);
  font-weight: var(--font-weight-medium);
}

.cell-number {
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-weight-medium);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: 9999px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
}

.badge--success { background: var(--color-success-light); color: #065f46; }
.badge--warning { background: var(--color-warning-light); color: #92400e; }
.badge--danger { background: var(--color-danger-light); color: #991b1b; }

@media (max-width: 1200px) {
  .summary-row { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .summary-row { grid-template-columns: 1fr; }
  .card-header { flex-direction: column; gap: var(--spacing-3); align-items: flex-start; }
}
</style>
