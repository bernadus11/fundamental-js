// latihan array dasar 
// catatan jika di array index dimulai dari 0 sedangkan panjang data (length) dimulai dari 1
const Buah = ['🍇', '🍒', '🍎','🍉']
console.log(Buah)

// latihan array dengan index 
const namaBuah2 = []
namaBuah2[0] = '🍇'
namaBuah2[1] = '🍉'
namaBuah2[2] = '🍒'
namaBuah2[3] = '🍎'
namaBuah2[4] = '🍌'
console.log(namaBuah2[2])

// latihan array dengan method includes atau true/false boolean dari array namaBuah2
const cekbuah = namaBuah2.includes('🍎')
console.log(cekbuah)
// sekarang coba pakai metode if else untuk mengecek apakah buah yang dicari ada atau tidak
const posisiApel = namaBuah2.indexOf('🍎')
if (namaBuah2) {
    console.log(`buah yang dimaksud berada di posisi index ke - ${posisiApel}`)
} else {
    console.log('buah tidak ditemukan')
}
// latihan function sederhana juga
function addName (name) {
    console.log(`nama yang dimasukkan adalah ${name}`)
}
addName('john')
// jika pakai arrow function dengan number 
const sum = (a, b) => {
    console.log(a - b)
}
sum (10, 6)

// kasus lain di array dan object jadi di dalam array bisa juga menyimpan data object seperti ini
// biasa digunakan untuk looping data atau menampilkan data dengan cara yang lebih mudah atau map
  const menuItems = [
    { id: 1, nama: "Peyek bayam", img: "./assets/peyek-bayam.jpg", kiloan: "1 Kg", harga: 80000 },
    { id: 2, nama: "Peyek kacang", img: "./assets/peyek.jpg", kiloan: "1 Kg", harga: 75000 },
    { id: 3, nama: "Peyek kacang hijau", img: "./assets/peyek-kacang-ijo.jpg", kiloan: "1 Kg", harga: 85000 },
    { id: 4, nama: "Peyek rebon", img: "./assets/peyek-rebon.jpg", kiloan: "1 Kg", harga: 90000 },
  ];
  console.log(menuItems[1])