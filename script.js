
let peserta = JSON.parse(localStorage.getItem("pesertaSeminar")) || [];

function pilihTiket(jenis, harga) {
    document.getElementById("tiket").value = jenis;

    document.getElementById("daftar").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("formPendaftaran")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const telepon = document.getElementById("telepon").value;
    const instansi = document.getElementById("instansi").value;
    const tiket = document.getElementById("tiket").value;

    const harga = tiket === "VIP" ? 100000 : 50000;

    const dataPeserta = {
        nama,
        email,
        telepon,
        instansi,
        tiket,
        harga
    };

    peserta.push(dataPeserta);

    localStorage.setItem(
        "pesertaSeminar",
        JSON.stringify(peserta)
    );

    alert("Pendaftaran berhasil!");

    this.reset();

    tampilkanPeserta();
});

function tampilkanPeserta() {

    const tabel = document.getElementById("daftarPeserta");

    tabel.innerHTML = "";

    let regular = 0;
    let vip = 0;

    peserta.forEach((p, index) => {

        if (p.tiket === "Regular") regular++;
        if (p.tiket === "VIP") vip++;

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(p.nama)}</td>
                <td>${escapeHTML(p.email)}</td>
                <td>${escapeHTML(p.instansi)}</td>
                <td>${escapeHTML(p.tiket)}</td>
                <td>Rp${p.harga.toLocaleString("id-ID")}</td>
            </tr>
        `;
    });

    document.getElementById("totalPeserta").innerText =
        peserta.length;

    document.getElementById("totalRegular").innerText =
        regular;

    document.getElementById("totalVIP").innerText =
        vip;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

// Menampilkan data saat halaman dibuka
tampilkanPeserta();
