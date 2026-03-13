<template>
  <div class="page-payables">
    <p class="page-description">Gerenciamento de contas a pagar e despesas operacionais.</p>

    <div v-if="summaryPending || saidasPending" class="loading-state">
      <span class="loading-spinner" />
      <span>Carregando dados...</span>
    </div>

    <div v-else-if="summaryError || saidasError" class="error-state">
      <p class="error-message">Erro ao carregar dados: {{ summaryError?.message || saidasError?.message }}</p>
      <button class="retry-btn" @click="refresh()">Tentar novamente</button>
    </div>

    <template v-else>
      <div class="summary-row">
        <div class="summary-item">
          <span class="summary-label">Total a Pagar</span>
          <span class="summary-value">{{ formatCurrency(summary?.totalSaidas ?? 0) }}</span>
        </div>
        <div class="summary-item">
          <!-- UNMATCHED: Pago este Mes has no backend equivalent -->
          <span class="summary-label">Pago este Mes</span>
          <span class="summary-value summary-value--success">N/A</span>
        </div>
        <div class="summary-item">
          <!-- UNMATCHED: Pendente has no backend equivalent -->
          <span class="summary-label">Pendente</span>
          <span class="summary-value summary-value--warning">N/A</span>
        </div>
        <div class="summary-item">
          <!-- UNMATCHED: Vencido has no backend equivalent -->
          <span class="summary-label">Vencido</span>
          <span class="summary-value summary-value--danger">N/A</span>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Despesas</h3>
          <div class="card-filters">
            <button class="filter-btn filter-btn--active">Todos</button>
          </div>
        </div>
        <div class="card-body">
          <table class="data-table" role="table">
            <thead>
              <tr>
                <th scope="col">Descricao</th>
                <th scope="col">Categoria</th>
                <th scope="col">Data</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="!payables.length">
                <td colspan="4" class="empty-state">Nenhuma despesa encontrada.</td>
              </tr>
              <tr v-for="item in payables" :key="item.id">
                <td class="cell-primary">{{ item.description }}</td>
                <td><span class="category-tag">{{ item.category ?? '—' }}</span></td>
                <td>{{ item.date }}</td>
                <td class="cell-number">{{ formatCurrency(item.amount) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
interface PayableDisplay {
  id: string
  description: string
  category: string | null
  date: string
  amount: number
  // UNMATCHED: status field has no backend equivalent
}

const { formatCurrency } = useFinance()

const { data: saidas, pending: saidasPending, error: saidasError, refresh: refreshSaidas } = useSaidas()
const { data: summary, pending: summaryPending, error: summaryError, refresh: refreshSummary } = useFinancialSummary()

function formatDate(isoDate: string): string {
  const d = new Date(isoDate)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

const payables = computed<PayableDisplay[]>(() => {
  if (!saidas.value) return []
  return saidas.value.map((s) => ({
    id: s.id,
    description: s.description,
    category: s.category,
    date: formatDate(s.date),
    amount: s.amount,
  }))
})

async function refresh() {
  await Promise.all([refreshSaidas(), refreshSummary()])
}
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

.loading-state {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  justify-content: center;
  padding: var(--spacing-8);
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-8);
}

.error-message {
  color: var(--color-danger);
  font-size: var(--font-size-sm);
}

.retry-btn {
  padding: var(--spacing-2) var(--spacing-4);
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-md);
  background: var(--color-accent);
  color: var(--color-text-inverse);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  font-family: var(--font-family);
  transition: opacity var(--transition-fast);
}

.retry-btn:hover {
  opacity: 0.9;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-8) !important;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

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
