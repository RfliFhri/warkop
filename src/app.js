document.addEventListener("alpine:init", () => {
  Alpine.data("products", () => ({
    items: [
      { id: 1, name: "Robusta Brazil", img: "1.jpg", price: 20000 },
      { id: 2, name: "Arabica Blend", img: "1.jpg", price: 25000 },
      { id: 3, name: "Primo Passo", img: "1.jpg", price: 30000 },
      { id: 4, name: "Aceh Gayo", img: "1.jpg", price: 35000 },
      { id: 5, name: "Sumatra Mandheling", img: "1.jpg", price: 40000 },
    ],
  }));

  Alpine.store("cart", {
    items: [],
    total: 0,
    quantity: 0,
    add(newItem) {
      // cek apakah ada barang yg sama
      const existingItem = this.items.find((item) => item.id === newItem.id);

      // jika belum ada
      if (!existingItem) {
        this.items.push({ ...newItem, quantity: 1, total: newItem.price });
        this.quantity++;
        this.total += newItem.price;
      } else {
        this.items = this.items.map((item) => {
          // jika barang berbeda
          if (item.id !== newItem.id) {
            return item;
          } else {
            item.quantity++;
            item.total = item.price * item.quantity;
            this.quantity++;
            this.total += item.price;
            return item;
          }
        });
      }
    },
    remove(id) {
      // ambil item yg diremove berdasarkan id nya
      const existingItem = this.items.find((item) => item.id === id);

      //   jika item lebih dari 1
      if (existingItem.quantity > 1) {
        // telusuri satu satu
        this.items = this.items.map((item) => {
          // jika id tidak sama
          if (item.id !== id) {
            return item;
          } else {
            item.quantity--;
            item.total = item.price * item.quantity;
            this.quantity--;
            this.total -= item.price;
            return item;
          }
        });
      } else if (existingItem.quantity === 1) {
        // jika item hanya 1
        this.items = this.items.filter((item) => item.id !== id);
        this.quantity--;
        this.total -= existingItem.price;
      }
    },
  });
});

// konfersi Mata uang
const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};
