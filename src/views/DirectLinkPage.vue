/* eslint-disable */
<template>
  <v-container>
    <v-row>
      <v-col>
        <!-- Pretraga i filtriranje -->
        <v-text-field
          v-model="search"
          label="🔍 Pretraga po nazivu"
          outlined
          dense
          clearable
          class="mb-3"
          @input="filterItems"
        />
        <v-select
          v-model="category"
          :items="categoryOptions"
          label="📂 Filtriraj po kategoriji"
          outlined
          dense
          clearable
          class="mb-4"
          @change="filterItems"
        />

        <!-- Dodaj proizvod -->
        <v-btn color="primary" class="mb-4" @click="openDialog()">
          <v-icon left>mdi-plus</v-icon>
          Dodaj proizvod
        </v-btn>

        <!-- Tablica -->
        <v-data-table
          :headers="headers"
          :items="paginatedItems"
          :items-per-page="itemsPerPage"
          :item-key="'id'"
          :loading="loading"
          dense
          hover
          class="elevation-2 rounded-lg"
          :footer-props="{
            'items-per-page-options': [5, 10, 20],
            'show-current-page': true,
            'show-first-last-page': true,
          }"
        >
          <!-- Thumbnail -->
          <template v-slot:item.thumbnail="{ item }">
            <v-img
              :src="item.thumbnail"
              max-width="80"
              max-height="80"
              class="rounded-lg elevation-1"
            />
          </template>

          <!-- Akcije -->
          <template v-slot:item.actions="{ item }">
            <v-btn
              color="blue"
              small
              class="mr-2 rounded-pill"
              elevation="1"
              @click="openDialog(item)"
            >
              <v-icon left small>mdi-pencil</v-icon>
              Uredi
            </v-btn>
            <v-btn
              color="red"
              small
              class="rounded-pill"
              elevation="1"
              @click="deleteItem(item.id)"
            >
              <v-icon left small>mdi-delete</v-icon>
              Obriši
            </v-btn>
          </template>
        </v-data-table>

        <!-- Pagination -->
        <v-pagination
          v-model="page"
          :length="pageCount"
          circle
          class="mt-4"
        ></v-pagination>

        <!-- Dialog -->
        <v-dialog v-model="dialog" max-width="600px">
          <v-card class="rounded-xl">
            <v-card-title class="headline font-weight-bold justify-center">
              {{ editedItem.id ? "✏️ Uredi proizvod" : "➕ Dodaj proizvod" }}
            </v-card-title>
            <v-card-text>
              <v-text-field v-model="editedItem.title" label="Naziv" outlined />
              <v-text-field
                v-model="editedItem.description"
                label="Opis"
                outlined
              />
              <v-text-field
                v-model="editedItem.price"
                label="Cijena"
                type="number"
                outlined
              />
              <v-text-field
                v-model="editedItem.category"
                label="Kategorija"
                outlined
              />
              <v-text-field
                v-model="editedItem.thumbnail"
                label="URL slike"
                outlined
              />
            </v-card-text>
            <v-card-actions>
              <v-spacer />
              <!-- Dugme Spremi - logika netaknuta -->
              <v-btn color="primary" class="rounded-pill" @click="saveItem">
                <v-icon left>mdi-content-save</v-icon> Spremi
              </v-btn>
              <v-btn text class="rounded-pill" @click="closeDialog">
                Odustani
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- Snackbar -->
        <v-snackbar
          v-model="alert"
          :color="alertColor"
          timeout="3000"
          rounded="pill"
        >
          {{ alertMsg }}
        </v-snackbar>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      items: [],
      filteredItems: [],
      headers: [
        { text: "ID", value: "id" },
        { text: "Naziv", value: "title" },
        { text: "Opis", value: "description" },
        { text: "Cijena (€)", value: "price" },
        { text: "Kategorija", value: "category" },
        { text: "Slika", value: "thumbnail" },
        { text: "Akcije", value: "actions", sortable: false },
      ],
      search: "",
      category: null,
      categoryOptions: [],
      loading: false,
      alert: false,
      alertMsg: "",
      alertColor: "success",
      page: 1,
      itemsPerPage: 5,
      dialog: false,
      editedItem: {
        id: null,
        title: "",
        description: "",
        price: "",
        category: "",
        thumbnail: "",
      },
    };
  },
  computed: {
    pageCount() {
      return Math.ceil(this.filteredItems.length / this.itemsPerPage);
    },
    paginatedItems() {
      const start = (this.page - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredItems.slice(start, end);
    },
  },
  watch: {
    itemsPerPage() {
      this.page = 1;
    },
    search() {
      this.filterItems();
      this.page = 1;
    },
    category() {
      this.filterItems();
      this.page = 1;
    },
  },
  created() {
    this.getItems();
  },
  methods: {
    getItems() {
      this.loading = true;
      api
        .getItems()
        .then((res) => {
          this.items = res.data;
          this.filteredItems = res.data;
          this.categoryOptions = [...new Set(res.data.map((i) => i.category))];
        })
        .catch(() => {
          this.showAlert("Greška pri dohvaćanju podataka", "error");
        })
        .finally(() => {
          this.loading = false;
        });
    },
    filterItems() {
      this.filteredItems = this.items.filter((item) => {
        const matchesSearch = item.title
          .toLowerCase()
          .includes(this.search.toLowerCase());
        const matchesCategory = this.category
          ? item.category === this.category
          : true;
        return matchesSearch && matchesCategory;
      });
      this.page = 1;
    },
    openDialog(item = null) {
      if (item) {
        this.editedItem = { ...item };
      } else {
        this.editedItem = {
          id: null,
          title: "",
          description: "",
          price: "",
          category: "",
          thumbnail: "",
        };
      }
      this.dialog = true;
    },
    closeDialog() {
      this.dialog = false;
      this.editedItem = {
        id: null,
        title: "",
        description: "",
        price: "",
        category: "",
        thumbnail: "",
      };
    },
    saveItem() {
      this.loading = true;
      if (this.editedItem.id) {
        api
          .updateItem(this.editedItem.id, this.editedItem)
          .then(() => {
            this.showAlert("Proizvod ažuriran!", "success");
            this.getItems();
            this.closeDialog();
          })
          .catch(() => {
            this.showAlert("Greška pri ažuriranju!", "error");
          })
          .finally(() => {
            this.loading = false;
          });
      } else {
        api
          .addItem(this.editedItem)
          .then(() => {
            this.showAlert("Proizvod dodan!", "success");
            this.getItems();
            this.closeDialog();
          })
          .catch(() => {
            this.showAlert("Greška pri dodavanju!", "error");
          })
          .finally(() => {
            this.loading = false;
          });
      }
    },
    deleteItem(id) {
      this.loading = true;
      api
        .deleteItem(id)
        .then(() => {
          this.showAlert("Obrisano!", "success");
          this.getItems();
        })
        .catch(() => {
          this.showAlert("Greška pri brisanju", "error");
        })
        .finally(() => {
          this.loading = false;
        });
    },
    showAlert(msg, color) {
      this.alertMsg = msg;
      this.alertColor = color;
      this.alert = true;
    },
  },
};
</script>
