<script setup>
import { Badge } from 'civic-ui'
</script>

<template>
  <div class="demo-cluster">
    <Badge>Draft</Badge>
    <Badge variant="primary">Published</Badge>
    <Badge variant="accent">New</Badge>
    <Badge variant="info">In review</Badge>
    <Badge variant="success">Approved</Badge>
    <Badge variant="warning">Due soon</Badge>
    <Badge variant="danger">Rejected</Badge>
    <Badge variant="outline" pill>12 open</Badge>
  </div>
</template>
