import Product from '../models/Product.js'

// @desc    Ambil semua produk (mendukung query ?category= & ?search=)
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res, next) => {
  try {
    const { category, search } = req.query
    const filter = {}

    if (category) filter.category = category
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ]
    }

    const products = await Product.find(filter).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    })
  } catch (err) {
    next(err)
  }
}

// @desc    Ambil satu produk berdasarkan ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      res.status(404)
      throw new Error('Produk tidak ditemukan')
    }

    res.status(200).json({ success: true, data: product })
  } catch (err) {
    next(err)
  }
}

// @desc    Buat produk baru
// @route   POST /api/products
// @access  Public
export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({ success: true, data: product })
  } catch (err) {
    next(err)
  }
}

// @desc    Perbarui produk
// @route   PUT /api/products/:id
// @access  Public
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!product) {
      res.status(404)
      throw new Error('Produk tidak ditemukan')
    }

    res.status(200).json({ success: true, data: product })
  } catch (err) {
    next(err)
  }
}

// @desc    Hapus produk
// @route   DELETE /api/products/:id
// @access  Public
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      res.status(404)
      throw new Error('Produk tidak ditemukan')
    }

    res.status(200).json({ success: true, data: {} })
  } catch (err) {
    next(err)
  }
}
