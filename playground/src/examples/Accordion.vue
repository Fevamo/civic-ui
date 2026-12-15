<script setup>
import { Accordion, AccordionItem } from 'civic-ui'
</script>

<template>
  <Accordion :heading-level="2">
    <AccordionItem title="When is the building office open?">
      Monday to Thursday from 8:30 to 16:00, Friday from 8:30 to 12:00.
    </AccordionItem>
    <AccordionItem title="Do I need an appointment?">
      Appointments are recommended for building applications and can be booked online.
    </AccordionItem>
    <AccordionItem title="Which documents do I need to bring?">
      Your ID and the reference number from your application confirmation.
    </AccordionItem>
  </Accordion>
</template>
