<template>
  <div>
    <NuxtRouteAnnouncer />
    <nav>
      <NuxtLink to="/">Dashboard</NuxtLink>
      <NuxtLink to="/contas-a-receber">Contas a Receber</NuxtLink>
      <NuxtLink to="/contas-a-pagar">Contas a Pagar</NuxtLink>
      <NuxtLink to="/metricas-mensais">Metricas Mensais</NuxtLink>
      <NuxtLink to="/totais">Totais</NuxtLink>
    </nav>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>
