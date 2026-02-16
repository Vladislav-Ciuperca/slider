const { createApp } = Vue

createApp({
    data() {
        return {
            images: [
                "img/img1.jpg",
                "img/img2.jpg",
                "img/img3.jpg",
                "img/img4.png",
                "img/img5.png",
            ],
            i: 0
        }
    },
    methods: {

        next() {
            if (this.i < this.images.length - 1) {
                this.i++;
            }
            else{
                this.i = 0
            }
        },

        prev(){
            if (this.i == 0) {
                this.i = this.images.length - 1;
            }else{
                this.i--;
            }
        },
        set(index){
            console.log(index);
            this.i = index;
        }

    },
    mounted() {

    }
}).mount('#app')