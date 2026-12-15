<script setup>
import { StatCard } from 'civic-ui'
</script>

<template>
  <div class="demo-grid">
    <StatCard label="Applications this month" value="1,284" :trend="4.2" trend-label="vs last month" />
    <StatCard label="Average processing time" value="3.1 days" :trend="-8.0" trend-label="vs last month" invert />
    <StatCard
      appearance="highlight"
      label="Housing fund"
      value="2.4"
      unit="million euros"
      :current="2.4"
      :goal="3"
      progress-label="Goal for 2027"
    />
  </div>
</template>
