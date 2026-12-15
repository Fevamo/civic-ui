<script setup>
import { Card } from 'civic-ui'
</script>

<template>
  <div class="demo-grid">
    <Card
      :heading-level="2"
      title="Parking permits"
      text="Resident permits and visitor passes, applied for online."
      media="/media/town-hall.jpg"
      media-alt="The town hall of Nordholm"
      eyebrow="Services"
      href="#"
    />
    <Card
      :heading-level="2"
      layout="row"
      title="Council approves the 2027 budget"
      date="3 December 2026"
      text="The budget passed with a majority after the second reading."
      href="#"
    />
    <Card
      :heading-level="2"
      layout="person"
      title="Ada Lovelace"
      subtitle="Head of the building office"
      :meta="[{ label: 'Building office', icon: 'location' }]"
      email="ada@nordholm.example"
    />
    <Card
      :heading-level="2"
      layout="download"
      title="Annual report 2026"
      file-type="PDF"
      file-size="2.4 MB"
      text="Finances, services and the year in review."
      href="#"
    />
  </div>
</template>
