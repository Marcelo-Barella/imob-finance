<template>
  <div class="page-payables">
    <p class="page-description">Gerenciamento de contas a pagar e despesas operacionais.</p>

    <div class="summary-row">
      <div class="summary-item">
        <span class="summary-label">Total a Pagar</span>
        <span class="summary-value">{{ formatCurrency(97320) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Pago este Mes</span>
        <span class="summary-value summary-value--success">{{ formatCurrency(68150) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Pendente</span>
        <span class="summary-value summary-value--warning">{{ formatCurrency(21670) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Vencido</span>
        <span class="summary-value summary-value--danger">{{ formatCurrency(7500) }}</span>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Despesas</h3>
        <div class="card-filters">
          <button class="filter-btn filter-btn--active">Todos</button>
          <button class="filter-btn">Pagos</button>
          <button class="filter-btn">Pendentes</button>
          <button class="filter-btn">Vencidos</button>
        </div>
      </div>
      <div class="card-body">
        <table class="data-table" role="table">
          <thead>
            <tr>
              <th scope="col">Descricao</th>
              <th scope="col">Categoria</th>
              <th scope="col">Vencimento</th>
              <th scope="col">Valor</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in payables" :key="item.id">
              <td class="cell-primary">{{ item.description }}</td>
              <td><span class="category-tag">{{ item.category }}</span></td>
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

const payables = [
  { id: 1, description: 'IPTU - Ed. Aurora', category: 'Impostos', dueDate: '10/03/2026', amount: 4200, status: 'Pago', statusType: 'success' },
  { id: 2, description: 'Manutencao - Cond. Verde', category: 'Manutencao', dueDate: '15/03/2026', amount: 1850, status: 'Pendente', statusType: 'warning' },
  { id: 3, description: 'Seguro Predial - Ed. Sol', category: 'Seguros', dueDate: '05/03/2026', amount: 3600, status: 'Pago', statusType: 'success' },
  { id: 4, description: 'Comissao - Corretor Silva', category: 'Comissoes', dueDate: '28/02/2026', amount: 7500, status: 'Vencido', statusType: 'danger' },
  { id: 5, description: 'Energia - Shopping Sul', category: 'Utilidades', dueDate: '20/03/2026', amount: 2340, status: 'Pendente', statusType: 'warning' },
  { id: 6, description: 'Condominio - Ed. Panorama', category: 'Condominio', dueDate: '08/03/2026', amount: 1890, status: 'Pago', statusType: 'success' },
  { id: 7, description: 'Pintura - Apt 301', category: 'Manutencao', dueDate: '25/03/2026', amount: 4800, status: 'Pendente', statusType: 'warning' },
  { id: 8, description: 'Honorarios Advocaticios', category: 'Juridico', dueDate: '12/03/2026', amount: 6500, status: 'Pago', statusType: 'success' },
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

.category-tag {
  display: inline-flex;
  padding: var(--spacing-1) var(--spacing-3);
  background: var(--color-bg);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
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
