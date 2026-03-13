<template>
  <div class="dashboard">
    <p class="page-description">Visao geral das financas imobiliarias.</p>

    <div v-if="summaryError" class="error-banner">
      Erro ao carregar resumo financeiro. Tente novamente mais tarde.
    </div>

    <div class="stats-grid">
      <div class="stat-card stat-card--success">
        <div class="stat-header">
          <span class="stat-label">Contas a Receber</span>
          <div class="stat-icon stat-icon--success" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          </div>
        </div>
        <span v-if="summaryPending" class="stat-value"><span class="skeleton skeleton--value" /></span>
        <span v-else class="stat-value">{{ formatCurrency(summary?.totalEntradas ?? 0) }}</span>
        <!-- UNMATCHED: No historical comparison endpoint available for percentage change -->
        <span class="stat-change stat-change--positive">--</span>
      </div>

      <div class="stat-card stat-card--danger">
        <div class="stat-header">
          <span class="stat-label">Contas a Pagar</span>
          <div class="stat-icon stat-icon--danger" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
              <polyline points="17 18 23 18 23 12" />
            </svg>
          </div>
        </div>
        <span v-if="summaryPending" class="stat-value"><span class="skeleton skeleton--value" /></span>
        <span v-else class="stat-value">{{ formatCurrency(summary?.totalSaidas ?? 0) }}</span>
        <!-- UNMATCHED: No historical comparison endpoint available for percentage change -->
        <span class="stat-change stat-change--negative">--</span>
      </div>

      <div class="stat-card stat-card--info">
        <div class="stat-header">
          <span class="stat-label">Saldo Liquido</span>
          <div class="stat-icon stat-icon--info" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
        </div>
        <span v-if="summaryPending" class="stat-value"><span class="skeleton skeleton--value" /></span>
        <span v-else class="stat-value">{{ formatCurrency(summary?.balance ?? 0) }}</span>
        <!-- UNMATCHED: No historical comparison endpoint available for percentage change -->
        <span class="stat-change stat-change--positive">--</span>
      </div>

      <!-- UNMATCHED: No properties/imoveis endpoint exists; keeping card with static placeholder -->
      <div class="stat-card stat-card--warning">
        <div class="stat-header">
          <span class="stat-label">Imoveis Ativos</span>
          <div class="stat-icon stat-icon--warning" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
        </div>
        <span class="stat-value">--</span>
        <span class="stat-change">--</span>
      </div>
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Receitas Recentes</h3>
          <NuxtLink to="/contas-a-receber" class="card-action">Ver todas</NuxtLink>
        </div>
        <div class="card-body">
          <div v-if="entradasError" class="error-message">
            Erro ao carregar receitas.
          </div>
          <table v-else class="data-table" role="table">
            <thead>
              <tr>
                <th scope="col">Imovel</th>
                <th scope="col">Inquilino</th>
                <th scope="col">Valor</th>
                <th scope="col">Data</th>
              </tr>
            </thead>
            <tbody v-if="entradasPending">
              <tr v-for="i in 4" :key="i">
                <td><span class="skeleton skeleton--text" /></td>
                <td><span class="skeleton skeleton--text" /></td>
                <td><span class="skeleton skeleton--text-sm" /></td>
                <td><span class="skeleton skeleton--text-sm" /></td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr v-for="entrada in recentEntradas" :key="entrada.id">
                <td>{{ entrada.description }}</td>
                <td>{{ entrada.source ?? '--' }}</td>
                <td>{{ formatCurrency(entrada.amount) }}</td>
                <td>{{ formatDate(entrada.date) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Despesas Recentes</h3>
          <NuxtLink to="/contas-a-pagar" class="card-action">Ver todas</NuxtLink>
        </div>
        <div class="card-body">
          <div v-if="saidasError" class="error-message">
            Erro ao carregar despesas.
          </div>
          <table v-else class="data-table" role="table">
            <thead>
              <tr>
                <th scope="col">Descricao</th>
                <th scope="col">Categoria</th>
                <th scope="col">Valor</th>
                <th scope="col">Data</th>
              </tr>
            </thead>
            <tbody v-if="saidasPending">
              <tr v-for="i in 4" :key="i">
                <td><span class="skeleton skeleton--text" /></td>
                <td><span class="skeleton skeleton--text" /></td>
                <td><span class="skeleton skeleton--text-sm" /></td>
                <td><span class="skeleton skeleton--text-sm" /></td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr v-for="saida in recentSaidas" :key="saida.id">
                <td>{{ saida.description }}</td>
                <td>{{ saida.category ?? '--' }}</td>
                <td>{{ formatCurrency(saida.amount) }}</td>
                <td>{{ formatDate(saida.date) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { formatCurrency } = useFinance()

const { data: summary, pending: summaryPending, error: summaryError } = useFinancialSummary()
const { data: entradas, pending: entradasPending, error: entradasError } = useEntradas()
const { data: saidas, pending: saidasPending, error: saidasError } = useSaidas()

const recentEntradas = computed(() => {
  if (!entradas.value) return []
  return [...entradas.value]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4)
})

const recentSaidas = computed(() => {
  if (!saidas.value) return []
  return [...saidas.value]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4)
})

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('pt-BR').format(date)
}
</script>

<style scoped>
.page-description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-8);
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
  transition: box-shadow var(--transition-base);
}

.stat-card:hover {
  box-shadow: var(--shadow-md);
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-3);
}

.stat-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
}

.stat-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon--success {
  background: var(--color-success-light);
  color: var(--color-success);
}

.stat-icon--danger {
  background: var(--color-danger-light);
  color: var(--color-danger);
}

.stat-icon--info {
  background: var(--color-info-light);
  color: var(--color-info);
}

.stat-icon--warning {
  background: var(--color-warning-light);
  color: var(--color-warning);
}

.stat-value {
  display: block;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin-bottom: var(--spacing-1);
}

.stat-change {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.stat-change--positive {
  color: var(--color-success);
}

.stat-change--negative {
  color: var(--color-danger);
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-6);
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

.card-action {
  font-size: var(--font-size-sm);
  color: var(--color-accent);
  font-weight: var(--font-weight-medium);
  transition: color var(--transition-fast);
}

.card-action:hover {
  color: var(--color-accent-light);
}

.card-body {
  padding: 0;
}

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

.data-table tr:last-child td {
  border-bottom: none;
}

.data-table tr:hover td {
  background: var(--color-surface-hover);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: 9999px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
}

.badge--success {
  background: var(--color-success-light);
  color: #065f46;
}

.badge--warning {
  background: var(--color-warning-light);
  color: #92400e;
}

.badge--danger {
  background: var(--color-danger-light);
  color: #991b1b;
}

.error-banner {
  background: var(--color-danger-light, #fef2f2);
  color: #991b1b;
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-6);
  font-size: var(--font-size-sm);
  border: 1px solid var(--color-danger, #fecaca);
}

.error-message {
  padding: var(--spacing-6);
  color: #991b1b;
  font-size: var(--font-size-sm);
  text-align: center;
}

.skeleton {
  display: inline-block;
  background: linear-gradient(90deg, var(--color-border, #e5e7eb) 25%, var(--color-border-light, #f3f4f6) 50%, var(--color-border, #e5e7eb) 75%);
  background-size: 200% 100%;
  animation: skeleton-pulse 1.5s ease-in-out infinite;
  border-radius: var(--radius-sm, 4px);
  vertical-align: middle;
}

.skeleton--value {
  width: 120px;
  height: 28px;
}

.skeleton--text {
  width: 100%;
  height: 16px;
  max-width: 140px;
}

.skeleton--text-sm {
  width: 80px;
  height: 16px;
}

@keyframes skeleton-pulse {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
