<template>
  <div class="dashboard">
    <p class="page-description">Visao geral das financas imobiliarias.</p>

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
        <span class="stat-value">{{ formatCurrency(184750) }}</span>
        <span class="stat-change stat-change--positive">+12.5% vs mes anterior</span>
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
        <span class="stat-value">{{ formatCurrency(97320) }}</span>
        <span class="stat-change stat-change--negative">+8.3% vs mes anterior</span>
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
        <span class="stat-value">{{ formatCurrency(87430) }}</span>
        <span class="stat-change stat-change--positive">+18.2% vs mes anterior</span>
      </div>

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
        <span class="stat-value">42</span>
        <span class="stat-change">3 novos este mes</span>
      </div>
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Receitas Recentes</h3>
          <NuxtLink to="/contas-a-receber" class="card-action">Ver todas</NuxtLink>
        </div>
        <div class="card-body">
          <table class="data-table" role="table">
            <thead>
              <tr>
                <th scope="col">Imovel</th>
                <th scope="col">Inquilino</th>
                <th scope="col">Valor</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Apt 301 - Ed. Aurora</td>
                <td>Maria Silva</td>
                <td>{{ formatCurrency(2800) }}</td>
                <td><span class="badge badge--success">Pago</span></td>
              </tr>
              <tr>
                <td>Sala 12 - Centro Emp.</td>
                <td>Tech Solutions Ltda</td>
                <td>{{ formatCurrency(5400) }}</td>
                <td><span class="badge badge--success">Pago</span></td>
              </tr>
              <tr>
                <td>Casa 7 - Cond. Verde</td>
                <td>Joao Santos</td>
                <td>{{ formatCurrency(3200) }}</td>
                <td><span class="badge badge--warning">Pendente</span></td>
              </tr>
              <tr>
                <td>Apt 502 - Ed. Sol</td>
                <td>Ana Oliveira</td>
                <td>{{ formatCurrency(1950) }}</td>
                <td><span class="badge badge--danger">Atrasado</span></td>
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
          <table class="data-table" role="table">
            <thead>
              <tr>
                <th scope="col">Descricao</th>
                <th scope="col">Categoria</th>
                <th scope="col">Valor</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>IPTU - Ed. Aurora</td>
                <td>Impostos</td>
                <td>{{ formatCurrency(4200) }}</td>
                <td><span class="badge badge--success">Pago</span></td>
              </tr>
              <tr>
                <td>Manutencao - Cond. Verde</td>
                <td>Manutencao</td>
                <td>{{ formatCurrency(1850) }}</td>
                <td><span class="badge badge--warning">Pendente</span></td>
              </tr>
              <tr>
                <td>Seguro - Ed. Sol</td>
                <td>Seguros</td>
                <td>{{ formatCurrency(3600) }}</td>
                <td><span class="badge badge--success">Pago</span></td>
              </tr>
              <tr>
                <td>Comissao - Corretor</td>
                <td>Comissoes</td>
                <td>{{ formatCurrency(7500) }}</td>
                <td><span class="badge badge--danger">Atrasado</span></td>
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
