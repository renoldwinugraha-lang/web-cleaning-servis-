/* =====================================
   VALIDASI FORM TRANSAKSI
===================================== */

const formTransaksi = document.querySelector("#formTransaksi");

if (formTransaksi) {

    formTransaksi.addEventListener("submit", function(e){

        e.preventDefault();

        const nama = document.querySelector("#nama").value.trim();
        const hp = document.querySelector("#hp").value.trim();
        const alamat = document.querySelector("#alamat").value.trim();
        const layanan = document.querySelector("#layanan").value;
        const tanggal = document.querySelector("#tanggal").value;
        const jumlah = document.querySelector("#jumlah").value;
        const pembayaran = document.querySelector("#pembayaran").value;

        if(
            nama === "" ||
            hp === "" ||
            alamat === "" ||
            layanan === "" ||
            tanggal === "" ||
            jumlah === "" ||
            pembayaran === ""
        ){
            alert("Semua data harus diisi!");
            return;
        }

        if(isNaN(hp)){
            alert("Nomor HP hanya boleh angka!");
            return;
        }

        if(jumlah <= 0){
            alert("Jumlah layanan tidak valid!");
            return;
        }

        alert("Transaksi berhasil disimpan.");

        formTransaksi.reset();

    });

}




/* =====================================
   ESTIMASI HARGA
===================================== */

const layanan = document.querySelector("#layanan");

if(layanan){

    layanan.addEventListener("change",function(){

        let harga = "";

        switch(this.value){

            case "Cleaning Rumah":
                harga = "Rp150.000";
                break;

            case "Cuci Sofa":
                harga = "Rp100.000";
                break;

            case "Deep Cleaning":
                harga = "Rp250.000";
                break;

            case "Cleaning Kantor":
                harga = "Rp300.000";
                break;

        }

        if(harga !== ""){

            alert("Estimasi Harga : " + harga);

        }

    });

}

