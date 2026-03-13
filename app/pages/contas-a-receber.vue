<template>
  <div class="page-receivables">
    <p class="page-description">Gerenciamento de contas a receber e alugueis.</p>

    <div class="summary-row">
      <div class="summary-item">
        <span class="summary-label">Total a Receber</span>
        <span class="summary-value">
          <template v-if="summaryPending">--</template>
          <template v-else>{{ formatCurrency(summary?.totalEntradas ?? 0) }}</template>
        </span>
      </div>
      <!-- UNMATCHED: no backend endpoint for receivables breakdown by status -->
      <div class="summary-item">
        <span class="summary-label">Recebido este Mes</span>
        <span class="summary-value summary-value--success">N/A</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Pendente</span>
        <span class="summary-value summary-value--warning">N/A</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Atrasado</span>
        <span class="summary-value summary-value--danger">N/A</span>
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
        <div v-if="entradasPending" class="loading-state">
          <div class="spinner" />
          <span>Carregando lancamentos...</span>
        </div>
        <div v-else-if="entradasError" class="error-state">
          <span class="error-icon">!</span>
          <span>Erro ao carregar dados: {{ entradasError.message }}</span>
          <button class="retry-btn" @click="refreshEntradas()">Tentar novamente</button>
        </div>
        <table v-else class="data-table" role="table">
          <thead>
            <tr>
              <th scope="col">Descricao</th>
              <th scope="col">Origem</th>
              <th scope="col">Data</th>
              <th scope="col">Valor</th>
              <th scope="col">Categoria</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in displayItems" :key="item.id">
              <td class="cell-primary">{{ item.description }}</td>
              <td>{{ item.source ?? '-' }}</td>
              <td>{{ item.formattedDate }}</td>
              <td class="cell-number">{{ formatCurrency(item.amount) }}</td>
              <td>{{ item.category ?? '-' }}</td>
            </tr>
            <tr v-if="displayItems.length === 0">
              <td colspan="5" class="empty-state">Nenhum lancamento encontrado.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Entrada } from '~/composables/useApi'

const { formatCurrency } = useFinance()

const {
  data: entradas,
  pending: entradasPending,
  error: entradasError,
  refresh: refreshEntradas,
} = useEntradas()

const {
  data: summary,
  pending: summaryPending,
} = useFinancialSummary()

interface DisplayItem {
  id: string
  description: string
  source: string | null
  formattedDate: string
  amount: number
  category: string | null
  // UNMATCHED: status field has no backend equivalent
}

function formatDate(isoDate: string): string {
  const d = new Date(isoDate)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function toDisplayItem(entrada: Entrada): DisplayItem {
  return {
    id: entrada.id,
    description: entrada.description,
    source: entrada.source,
    formattedDate: formatDate(entrada.date),
    amount: entrada.amount,
    category: entrada.category,
  }
}

const displayItems = computed<DisplayItem[]>(() =>
  (entradas.value ?? []).map(toDisplayItem),
)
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

.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  padding: var(--spacing-12);
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.spinner {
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
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  padding: var(--spacing-8);
  color: var(--color-danger);
  font-size: var(--font-size-sm);
}

.error-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--color-danger-light);
  color: var(--color-danger);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.retry-btn {
  padding: var(--spacing-2) var(--spacing-4);
  border: 1px solid var(--color-danger);
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-danger);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  font-family: var(--font-family);
  transition: all var(--transition-fast);
}

.retry-btn:hover {
  background: var(--color-danger-light);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-8);
  color: var(--color-text-muted);
  font-style: italic;
}

@media (max-width: 1200px) {
  .summary-row { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .summary-row { grid-template-columns: 1fr; }
  .card-header { flex-direction: column; gap: var(--spacing-3); align-items: flex-start; }
}
</style>
