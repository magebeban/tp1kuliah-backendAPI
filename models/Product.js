import mongoose from 'mongoose'

const specsSchema = new mongoose.Schema(
  {
    durability: { type: Number, min: 0, max: 10, required: true },
    waterproof: { type: Number, min: 0, max: 10, required: true },
    portability: { type: Number, min: 0, max: 10, required: true },
    warmth: { type: Number, min: 0, max: 10, required: true },
  },
  { _id: false }
)

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama produk wajib diisi'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Kategori wajib diisi'],
      enum: [
        'Tenda & Shelter',
        'Tas & Carrier',
        'Alas Kaki',
        'Pakaian',
        'Perlengkapan Masak',
        'Navigasi & Safety',
      ],
    },
    material: {
      type: String,
      required: [true, 'Material wajib diisi'],
      trim: true,
    },
    capacity: {
      type: String,
      required: [true, 'Kapasitas/ukuran wajib diisi'],
      trim: true,
    },
    weight: {
      type: Number,
      required: [true, 'Berat (gram) wajib diisi'],
      min: 0,
    },
    price: {
      type: Number,
      required: [true, 'Harga wajib diisi'],
      min: 0,
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    notes: {
      type: [String],
      default: [],
    },
    specs: {
      type: specsSchema,
      required: true,
    },
    hue: {
      type: String,
      default: '#E8622C',
    },
    desc: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
)

export default mongoose.model('Product', productSchema)
