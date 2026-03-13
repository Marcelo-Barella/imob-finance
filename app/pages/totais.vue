<template>
  <div class="page-totals">
    <p class="page-description">Resumo consolidado mensal e anual.</p>

    <div class="totals-highlight">
      <div class="highlight-card highlight-card--primary">
        <span class="highlight-label">Receita Anual (2026)</span>
        <span class="highlight-value">{{ formatCurrency(1022750) }}</span>
        <span class="highlight-sub">Projecao: {{ formatCurrency(2210000) }}</span>
      </div>
      <div class="highlight-card highlight-card--accent">
        <span class="highlight-label">Despesa Anual (2026)</span>
        <span class="highlight-value">{{ formatCurrency(566320) }}</span>
        <span class="highlight-sub">Projecao: {{ formatCurrency(1167840) }}</span>
      </div>
      <div class="highlight-card highlight-card--success">
        <span class="highlight-label">Lucro Anual (2026)</span>
        <span class="highlight-value">{{ formatCurrency(456430) }}</span>
        <span class="highlight-sub">Margem: 44.6%</span>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Totais Mensais - 2026</h3>
      </div>
      <div class="card-body">
        <table class="data-table" role="table">
          <thead>
            <tr>
              <th scope="col">Mes</th>
              <th scope="col" class="th-number">Receitas</th>
              <th scope="col" class="th-number">Despesas</th>
              <th scope="col" class="th-number">Lucro</th>
              <th scope="col" class="th-number">Margem</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="month in monthlyTotals" :key="month.name">
              <td class="cell-primary">{{ month.name }}</td>
              <td class="cell-number cell-income">{{ formatCurrency(month.income) }}</td>
              <td class="cell-number cell-expense">{{ formatCurrency(month.expense) }}</td>
              <td class="cell-number cell-profit" :class="{ 'cell-profit--negative': month.income - month.expense < 0 }">
                {{ formatCurrency(month.income - month.expense) }}
              </td>
              <td class="cell-number">
                <span class="margin-indicator" :class="marginClass(month)">
                  {{ ((month.income - month.expense) / month.income * 100).toFixed(1) }}%
                </span>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td class="cell-primary">Total</td>
              <td class="cell-number cell-income">{{ formatCurrency(totalIncome) }}</td>
              <td class="cell-number cell-expense">{{ formatCurrency(totalExpense) }}</td>
              <td class="cell-number cell-profit">{{ formatCurrency(totalIncome - totalExpense) }}</td>
              <td class="cell-number">
                <span class="margin-indicator margin-indicator--good">
                  {{ ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) }}%
                </span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { formatCurrency } = useFinance()

const monthlyTotals = [
  { name: 'Janeiro', income: 164000, expense: 88000 },
  { name: 'Fevereiro', income: 178000, expense: 95000 },
  { name: 'Marco', income: 184750, expense: 97320 },
  { name: 'Abril', income: 168000, expense: 91000 },
  { name: 'Maio', income: 172000, expense: 98000 },
  { name: 'Junho', income: 156000, expense: 97000 },
]

const totalIncome = computed(() => monthlyTotals.reduce((s, m) => s + m.income, 0))
const totalExpense = computed(() => monthlyTotals.reduce((s, m) => s + m.expense, 0))

function marginClass(month: { income: number; expense: number }) {
  const margin = (month.income - month.expense) / month.income
  if (margin >= 0.45) return 'margin-indicator--good'
  if (margin >= 0.3) return 'margin-indicator--ok'
  return 'margin-indicator--low'
}
</script>

<style scoped>
.page-description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

.totals-highlight {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-8);
}

.highlight-card {
  border-radius: var(--radius-xl);
  padding: var(--spacing-8) var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  color: var(--color-text-inverse);
}

.highlight-card--primary { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light)); }
.highlight-card--accent { background: linear-gradient(135deg, #4f46e5, #6366f1); }
.highlight-card--success { background: linear-gradient(135deg, #059669, #10b981); }

.highlight-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  opacity: 0.85;
}

.highlight-value {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.02em;
}

.highlight-sub {
  font-size: var(--font-size-sm);
  opacity: 0.7;
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.card-header {
  padding: var(--spacing-5) var(--spacing-6);
  border-bottom: 1px solid var(--color-border);
}

.card-title {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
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

.th-number { text-align: right; }

.data-table td {
  padding: var(--spacing-4) var(--spacing-6);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border-light);
}

.data-table tr:hover td { background: var(--color-surface-hover); }

.data-table tfoot td {
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  border-top: 2px solid var(--color-border);
  border-bottom: none;
  background: var(--color-bg);
}

.cell-primary {
  color: var(--color-text);
  font-weight: var(--font-weight-medium);
}

.cell-number {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-weight-medium);
}

.cell-income { color: var(--color-success); }
.cell-expense { color: var(--color-danger); }
.cell-profit { color: var(--color-text); font-weight: var(--font-weight-semibold); }
.cell-profit--negative { color: var(--color-danger); }

.margin-indicator {
  display: inline-flex;
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: 9999px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
}

.margin-indicator--good { background: var(--color-success-light); color: #065f46; }
.margin-indicator--ok { background: var(--color-warning-light); color: #92400e; }
.margin-indicator--low { background: var(--color-danger-light); color: #991b1b; }

@media (max-width: 1200px) {
  .totals-highlight { grid-template-columns: 1fr; }
}
</style>
