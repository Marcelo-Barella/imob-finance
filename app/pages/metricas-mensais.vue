<template>
  <div class="page-metrics">
    <p class="page-description">Visao geral das metricas financeiras mensais.</p>

    <div class="metrics-grid">
      <!-- UNMATCHED: no occupancy endpoint -->
      <div class="metric-card">
        <div class="metric-header">
          <h3 class="metric-title">Taxa de Ocupacao</h3>
        </div>
        <div class="metric-body">
          <div class="progress-ring">
            <svg viewBox="0 0 120 120" class="progress-svg" aria-hidden="true">
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" stroke-width="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-success)" stroke-width="10"
                stroke-dasharray="314" stroke-dashoffset="31.4" stroke-linecap="round"
                transform="rotate(-90 60 60)" />
            </svg>
            <span class="progress-value">90%</span>
          </div>
          <div class="metric-details">
            <div class="detail-item">
              <span class="detail-label">Ocupados</span>
              <span class="detail-value">38</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Vacantes</span>
              <span class="detail-value">4</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Total</span>
              <span class="detail-value">42</span>
            </div>
          </div>
        </div>
      </div>

      <!-- UNMATCHED: no delinquency endpoint -->
      <div class="metric-card">
        <div class="metric-header">
          <h3 class="metric-title">Taxa de Inadimplencia</h3>
        </div>
        <div class="metric-body">
          <div class="progress-ring">
            <svg viewBox="0 0 120 120" class="progress-svg" aria-hidden="true">
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" stroke-width="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-danger)" stroke-width="10"
                stroke-dasharray="314" stroke-dashoffset="289" stroke-linecap="round"
                transform="rotate(-90 60 60)" />
            </svg>
            <span class="progress-value">8%</span>
          </div>
          <div class="metric-details">
            <div class="detail-item">
              <span class="detail-label">Inadimplentes</span>
              <span class="detail-value">3</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Em dia</span>
              <span class="detail-value">35</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Valor em aberto</span>
              <span class="detail-value">{{ formatCurrency(14000) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-header">
          <h3 class="metric-title">Margem Operacional</h3>
        </div>
        <div class="metric-body">
          <div v-if="summaryPending" class="loading-state">Carregando...</div>
          <div v-else-if="summaryError" class="error-state">Erro ao carregar dados</div>
          <template v-else>
            <div class="progress-ring">
              <svg viewBox="0 0 120 120" class="progress-svg" aria-hidden="true">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" stroke-width="10" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-accent)" stroke-width="10"
                  stroke-dasharray="314" :stroke-dashoffset="margemOffset" stroke-linecap="round"
                  transform="rotate(-90 60 60)" />
              </svg>
              <span class="progress-value">{{ margemPercent }}%</span>
            </div>
            <div class="metric-details">
              <div class="detail-item">
                <span class="detail-label">Receita</span>
                <span class="detail-value">{{ formatCurrency(summary?.totalEntradas ?? 0) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Despesa</span>
                <span class="detail-value">{{ formatCurrency(summary?.totalSaidas ?? 0) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Lucro</span>
                <span class="detail-value">{{ formatCurrency(summary?.balance ?? 0) }}</span>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Evolucao Mensal</h3>
      </div>
      <div class="card-body">
        <div v-if="chartPending" class="loading-state">Carregando...</div>
        <div v-else-if="chartError" class="error-state">Erro ao carregar dados</div>
        <template v-else>
          <div class="chart-bars">
            <div v-for="month in monthlyData" :key="month.key" class="chart-column">
              <div class="bar-group">
                <div class="bar bar--income" :style="{ height: `${(month.income / maxValue) * 160}px` }" :aria-label="`Receita ${month.label}: ${formatCurrency(month.income)}`">
                  <span class="bar-tooltip">{{ formatCurrency(month.income) }}</span>
                </div>
                <div class="bar bar--expense" :style="{ height: `${(month.expense / maxValue) * 160}px` }" :aria-label="`Despesa ${month.label}: ${formatCurrency(month.expense)}`">
                  <span class="bar-tooltip">{{ formatCurrency(month.expense) }}</span>
                </div>
              </div>
              <span class="chart-label">{{ month.label }}</span>
            </div>
          </div>
          <div class="chart-legend">
            <div class="legend-item">
              <span class="legend-dot legend-dot--income"></span>
              <span>Receitas</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot legend-dot--expense"></span>
              <span>Despesas</span>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { formatCurrency } = useFinance()

const { data: summary, pending: summaryPending, error: summaryError } = useFinancialSummary()
const { data: entradas, pending: entradasPending, error: entradasError } = useEntradas()
const { data: saidas, pending: saidasPending, error: saidasError } = useSaidas()

const CIRCUMFERENCE = 314

const margemPercent = computed(() => {
  if (!summary.value || summary.value.totalEntradas === 0) return 0
  return Math.round(summary.value.balance / summary.value.totalEntradas * 100)
})

const margemOffset = computed(() => CIRCUMFERENCE * (1 - margemPercent.value / 100))

const { monthlyData } = useMonthlyAggregation(entradas, saidas)

const chartPending = computed(() => entradasPending.value || saidasPending.value)
const chartError = computed(() => entradasError.value || saidasError.value)

const maxValue = computed(() => {
  if (monthlyData.value.length === 0) return 1
  return Math.max(...monthlyData.value.map(m => Math.max(m.income, m.expense)))
})
</script>

<style scoped>
.page-description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-8);
}

.metric-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.metric-header {
  padding: var(--spacing-5) var(--spacing-6);
  border-bottom: 1px solid var(--color-border);
}

.metric-title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}

.metric-body {
  padding: var(--spacing-6);
  display: flex;
  align-items: center;
  gap: var(--spacing-6);
}

.progress-ring {
  position: relative;
  flex-shrink: 0;
}

.progress-svg {
  width: 100px;
  height: 100px;
}

.progress-value {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
}

.metric-details {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  flex: 1;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.detail-value {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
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

.card-body {
  padding: var(--spacing-6);
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  gap: var(--spacing-4);
  min-height: 200px;
  padding-top: var(--spacing-4);
}

.chart-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-3);
  flex: 1;
}

.bar-group {
  display: flex;
  gap: var(--spacing-2);
  align-items: flex-end;
}

.bar {
  width: 28px;
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  transition: opacity var(--transition-fast);
  position: relative;
  min-height: 4px;
}

.bar:hover {
  opacity: 0.85;
}

.bar:hover .bar-tooltip {
  opacity: 1;
  visibility: visible;
}

.bar--income { background: var(--color-success); }
.bar--expense { background: var(--color-danger); }

.bar-tooltip {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-primary-dark);
  color: var(--color-text-inverse);
  font-size: var(--font-size-xs);
  padding: var(--spacing-1) var(--spacing-2);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all var(--transition-fast);
  pointer-events: none;
}

.chart-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  font-weight: var(--font-weight-medium);
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: var(--spacing-6);
  margin-top: var(--spacing-6);
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--color-border-light);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.legend-dot--income { background: var(--color-success); }
.legend-dot--expense { background: var(--color-danger); }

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
  .metrics-grid { grid-template-columns: 1fr; }
}
</style>
