<template>
  <div class="page-totals">
    <p class="page-description">Resumo consolidado mensal e anual.</p>

    <div v-if="loading" class="loading-state">Carregando...</div>
    <div v-else-if="hasError" class="error-state">Erro ao carregar dados</div>
    <template v-else>
      <div class="totals-highlight">
        <div class="highlight-card highlight-card--primary">
          <span class="highlight-label">Receita Anual ({{ currentYear }})</span>
          <span class="highlight-value">{{ formatCurrency(annualIncome) }}</span>
          <span class="highlight-sub">Projecao: {{ formatCurrency(projectedIncome) }}</span>
        </div>
        <div class="highlight-card highlight-card--accent">
          <span class="highlight-label">Despesa Anual ({{ currentYear }})</span>
          <span class="highlight-value">{{ formatCurrency(annualExpense) }}</span>
          <span class="highlight-sub">Projecao: {{ formatCurrency(projectedExpense) }}</span>
        </div>
        <div class="highlight-card highlight-card--success">
          <span class="highlight-label">Lucro Anual ({{ currentYear }})</span>
          <span class="highlight-value">{{ formatCurrency(annualIncome - annualExpense) }}</span>
          <span class="highlight-sub">Margem: {{ annualIncome > 0 ? ((annualIncome - annualExpense) / annualIncome * 100).toFixed(1) : '0.0' }}%</span>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Totais Mensais - {{ currentYear }}</h3>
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
              <tr v-for="month in currentYearMonthly" :key="month.key">
                <td class="cell-primary">{{ month.name }}</td>
                <td class="cell-number cell-income">{{ formatCurrency(month.income) }}</td>
                <td class="cell-number cell-expense">{{ formatCurrency(month.expense) }}</td>
                <td class="cell-number cell-profit" :class="{ 'cell-profit--negative': month.income - month.expense < 0 }">
                  {{ formatCurrency(month.income - month.expense) }}
                </td>
                <td class="cell-number">
                  <span class="margin-indicator" :class="marginClass(month)">
                    {{ month.income > 0 ? ((month.income - month.expense) / month.income * 100).toFixed(1) : '0.0' }}%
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
                  <span class="margin-indicator" :class="totalMarginClass">
                    {{ totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : '0.0' }}%
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const { formatCurrency } = useFinance()

const { data: entradas, pending: entradasPending, error: entradasError } = useEntradas()
const { data: saidas, pending: saidasPending, error: saidasError } = useSaidas()

const loading = computed(() => entradasPending.value || saidasPending.value)
const hasError = computed(() => entradasError.value || saidasError.value)

const currentYear = new Date().getFullYear()

const { monthlyData } = useMonthlyAggregation(entradas, saidas)

const currentYearMonthly = computed(() =>
  monthlyData.value.filter(m => m.key.startsWith(String(currentYear)))
)

const annualIncome = computed(() =>
  (entradas.value ?? [])
    .filter(e => new Date(e.date).getFullYear() === currentYear)
    .reduce((sum, e) => sum + e.amount, 0)
)

const annualExpense = computed(() =>
  (saidas.value ?? [])
    .filter(s => new Date(s.date).getFullYear() === currentYear)
    .reduce((sum, s) => sum + s.amount, 0)
)

const monthsElapsed = computed(() => {
  const now = new Date()
  return now.getFullYear() === currentYear ? now.getMonth() + 1 : 12
})

const projectedIncome = computed(() =>
  monthsElapsed.value > 0 ? (annualIncome.value / monthsElapsed.value) * 12 : 0
)

const projectedExpense = computed(() =>
  monthsElapsed.value > 0 ? (annualExpense.value / monthsElapsed.value) * 12 : 0
)

const totalIncome = computed(() => currentYearMonthly.value.reduce((s, m) => s + m.income, 0))
const totalExpense = computed(() => currentYearMonthly.value.reduce((s, m) => s + m.expense, 0))

function marginClass(month: { income: number; expense: number }) {
  if (month.income === 0) return 'margin-indicator--low'
  const margin = (month.income - month.expense) / month.income
  if (margin >= 0.45) return 'margin-indicator--good'
  if (margin >= 0.3) return 'margin-indicator--ok'
  return 'margin-indicator--low'
}

const totalMarginClass = computed(() => {
  if (totalIncome.value === 0) return 'margin-indicator--low'
  const margin = (totalIncome.value - totalExpense.value) / totalIncome.value
  if (margin >= 0.45) return 'margin-indicator--good'
  if (margin >= 0.3) return 'margin-indicator--ok'
  return 'margin-indicator--low'
})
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

.loading-state,
.error-state {
  padding: var(--spacing-8);
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.error-state {
  color: var(--color-danger);
}

@media (max-width: 1200px) {
  .totals-highlight { grid-template-columns: 1fr; }
}
</style>
