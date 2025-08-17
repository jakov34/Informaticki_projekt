<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>Informatički projekt</v-toolbar-title>
      <v-spacer />
      <v-btn to="/" text>Početna</v-btn>
      <v-btn to="/products" text>Proizvodi</v-btn>
    </v-app-bar>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: "App",
};
</script>
