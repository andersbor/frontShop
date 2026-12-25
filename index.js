const baseUrlCustomers = 'https://localhost:7137/api/customers';
anotherUrl = 'https://northwind.vercel.app/api/customers?limit=5';

Vue.createApp({
    data() {
        return {
            customers: [],
            orders: [],
            errorMessage: null

        }
    },
    created() {
        this.getCustomers(baseUrlCustomers);
    },
    methods: {
        getCustomers(url) {
            axios.get(url)
                .then(response => {
                    this.customers = response.data;
                })
                .catch(error => {
                    this.errorMessage = 'Error fetching customers: ' + error.message;
                    console.error(this.error);
                });
        },
        getOrders(customerId) {
            const ordersUrl = `${baseUrlCustomers}/${customerId}/orders`;
            axios.get(ordersUrl)
                .then(response => {
                    this.orders = response.data;
                })
                .catch(error => {
                    this.errorMessage = 'Error fetching orders: ' + error.message;
                    console.error(this.error);
                });
        }
    }
}).mount('#app')