import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import Product from './models/Product.js'
import mongoose from 'mongoose'

dotenv.config()

const products = [
  {
    name: 'Windbreaker 2P',
    category: 'Tenda & Shelter',
    material: 'Ripstop Nylon 210T, double layer',
    capacity: '2 orang',
    weight: 2100,
    price: 875000,
    stock: 24,
    notes: ['Anti air', 'Frame aluminium', 'Setup 5 menit'],
    specs: { durability: 8, waterproof: 9, portability: 6, warmth: 5 },
    hue: '#E8622C',
    desc: 'Tenda dome ringkas untuk dua orang dengan double layer yang stabil menghadapi angin kencang di ketinggian. Frame aluminium 7001 membuatnya kokoh namun tetap ringan dibawa.',
  },
  {
    name: 'TrailMaster 60',
    category: 'Tas & Carrier',
    material: 'Cordura 500D, rangka internal',
    capacity: '60 liter',
    weight: 1850,
    price: 1250000,
    stock: 15,
    notes: ['Rain cover', 'Back system adjustable', 'Multi kompartemen'],
    specs: { durability: 9, waterproof: 6, portability: 5, warmth: 0 },
    hue: '#C9522A',
    desc: 'Carrier 60L dengan sistem punggung yang dapat disesuaikan tinggi tubuh, cocok untuk pendakian 3–5 hari. Rangka internal menjaga beban tetap stabil di medan menanjak.',
  },
  {
    name: 'RockGrip Mid',
    category: 'Alas Kaki',
    material: 'Suede leather, sol vibram',
    capacity: 'Ukuran 38–44',
    weight: 780,
    price: 650000,
    stock: 32,
    notes: ['Grip agresif', 'Ankle support', 'Water resistant'],
    specs: { durability: 8, waterproof: 7, portability: 7, warmth: 3 },
    hue: '#A9622F',
    desc: 'Sepatu gunung mid-cut dengan sol vibram bergrip agresif untuk jalur berbatu dan licin, dilengkapi ankle support agar kaki tetap stabil menuruni lereng curam.',
  },
  {
    name: 'StormShell Jacket',
    category: 'Pakaian',
    material: 'Hardshell 3-layer, seam taped',
    capacity: 'S – XXL',
    weight: 420,
    price: 780000,
    stock: 40,
    notes: ['Waterproof 10.000mm', 'Breathable', 'Hood adjustable'],
    specs: { durability: 7, waterproof: 10, portability: 8, warmth: 6 },
    hue: '#E8622C',
    desc: 'Jaket hardshell 3-layer dengan seam taping penuh, melindungi dari hujan deras dan angin gunung sekaligus tetap breathable saat perjalanan panjang.',
  },
  {
    name: 'FlameGo Mini',
    category: 'Perlengkapan Masak',
    material: 'Aluminium alloy, kompor gas portable',
    capacity: '1 tungku',
    weight: 190,
    price: 285000,
    stock: 50,
    notes: ['Ringkas lipat', 'Ignitor otomatis', 'Kompatibel kanister'],
    specs: { durability: 7, waterproof: 2, portability: 10, warmth: 8 },
    hue: '#8FA998',
    desc: 'Kompor gas portable seukuran genggaman dengan ignitor otomatis, ideal untuk memasak cepat di camp tanpa membebani ransel.',
  },
  {
    name: 'TrailFinder Pro',
    category: 'Navigasi & Safety',
    material: 'GPS handheld, casing rugged IP67',
    capacity: 'Baterai 20 jam',
    weight: 230,
    price: 1450000,
    stock: 18,
    notes: ['Peta offline', 'Tahan banting', 'Kompas digital'],
    specs: { durability: 9, waterproof: 8, portability: 8, warmth: 0 },
    hue: '#6B8F71',
    desc: 'GPS handheld tahan banting dengan peta offline dan kompas digital, membantu navigasi akurat di jalur pendakian tanpa sinyal seluler.',
  },
]

const seedData = async () => {
  try {
    await connectDB()
    await Product.deleteMany()
    await Product.insertMany(products)
    console.log('Data produk berhasil di-seed')
    process.exit()
  } catch (err) {
    console.error(`Gagal seed data: ${err.message}`)
    process.exit(1)
  } finally {
    mongoose.connection.close()
  }
}

seedData()
