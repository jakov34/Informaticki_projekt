<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="10" class="pa-6">
          <v-card-title
            class="headline font-weight-bold blue--text text--darken-2 justify-center"
          >
            Informatički projekt
          </v-card-title>
          <v-divider class="mb-4"></v-divider>
          <v-card-text>
            <v-row>
              <v-col cols="12">
                <v-alert type="info" border="left" colored-border>
                  <span class="font-weight-bold">Tehnologije:</span>
                  <ul>
                    <li>Vue.js</li>
                    <li>Vuetify CSS framework</li>
                    <li>Vue Router</li>
                    <li>Axios</li>
                    <li>Node.js backend</li>
                    <li>MySQL</li>
                    <li>DummyJSON API</li>
                  </ul>
                </v-alert>
              </v-col>
              <v-col cols="12">
                <v-alert type="success" border="left" colored-border>
                  <span class="font-weight-bold">Funkcionalnosti:</span>
                  <ul>
                    <li>Responzivna stranica</li>
                    <li>Paginacija, pretraga, filtriranje</li>
                    <li>Custom komponenta</li>
                    <li>Alert poruke</li>
                    <li>CRUD operacije (dodaj, uredi, obriši)</li>
                    <li>Podaci automatski spremljeni u MySQL</li>
                  </ul>
                </v-alert>
              </v-col>
              <v-col cols="12">
                <v-alert type="warning" border="left" colored-border>
                  <span class="font-weight-bold">Napomena:</span>
                  <ul>
                    <li>Sav kod javno dostupan na GitHub-u</li>
                    <li>
                      Za prikaz proizvoda klikni na
                      <v-btn color="primary" text to="/products"
                        >Proizvodi</v-btn
                      >
                    </li>
                  </ul>
                </v-alert>
              </v-col>
            </v-row>
            <custom-component />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import CustomComponent from "../components/CustomComponent.vue";
export default {
  components: { CustomComponent },
};
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f2fd 0%, #fffde7 100%);
}
</style>