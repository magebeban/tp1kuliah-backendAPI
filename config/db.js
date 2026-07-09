import mongoose from 'mongoose'

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    console.error('MONGODB_URI belum diatur di file .env')
    process.exit(1)
  }

  try {
    await mongoose.connect(uri)
    console.log(`MongoDB tersambung: ${mongoose.connection.host}`)
  } catch (err) {
    console.error(`Gagal konek ke MongoDB: ${err.message}`)
    process.exit(1)
  }
}
