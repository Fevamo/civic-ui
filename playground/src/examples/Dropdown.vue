<script setup>
import { Dropdown } from 'civic-ui'
</script>

<template>
  <div class="demo-stack">
    <Dropdown trigger-variant="chevron-label" label="Services">
      <a href="#">Parking permits</a>
      <a href="#">Waste collection</a>
      <a href="#">Building applications</a>
      <a href="#">Library account</a>
    </Dropdown>

    <Dropdown trigger-variant="user" name="Ada Lovelace" role="Building office">
      <a href="#">Profile</a>
      <a href="#">Notifications</a>
      <a href="#">Sign out</a>
    </Dropdown>
  </div>
</template>
