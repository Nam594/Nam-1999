var express = require('express');
var app = express();

app.use(express.json());

// Mock data
let categories = [];
let products = [];
let categoryIdCounter = 1;
let productIdCounter = 1;

// Categories routes
app.get('/categories', (req, res) => {
  res.json({
    success: true,
    data: categories.filter(cat => !cat.isDelete)
  });
});

app.get('/categories/:id', (req, res) => {
  const category = categories.find(cat => cat._id == req.params.id && !cat.isDelete);
  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  res.json({ success: true, data: category });
});

app.post('/categories', (req, res) => {
  try {
    const newCategory = {
      _id: categoryIdCounter++,
      name: req.body.name,
      isDelete: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    categories.push(newCategory);
    res.json({ success: true, data: newCategory });
  } catch (error) {
    res.status(400).json({ success: false, data: error });
  }
});

app.put('/categories/:id', (req, res) => {
  try {
    const category = categories.find(cat => cat._id == req.params.id && !cat.isDelete);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    category.name = req.body.name;
    category.updatedAt = new Date();
    res.json({ success: true, data: category });
  } catch (error) {
    res.status(400).json({ success: false, data: error });
  }
});

app.delete('/categories/:id', (req, res) => {
  try {
    const category = categories.find(cat => cat._id == req.params.id && !cat.isDelete);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    category.isDelete = true;
    category.updatedAt = new Date();
    res.json({ 
      success: true, 
      data: category, 
      message: 'Category marked as deleted successfully' 
    });
  } catch (error) {
    res.status(404).json({ success: false, data: error });
  }
});

// Products routes
app.get('/products', (req, res) => {
  try {
    res.json({
      success: true,
      data: products.filter(prod => !prod.isDelete)
    });
  } catch (error) {
    res.status(500).json({ success: false, data: error });
  }
});

app.get('/products/:id', (req, res) => {
  try {
    const product = products.find(prod => prod._id == req.params.id && !prod.isDelete);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(404).json({ success: false, data: error });
  }
});

app.post('/products', (req, res) => {
  try {
    const newProduct = {
      _id: productIdCounter++,
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      isDelete: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    products.push(newProduct);
    res.json({ success: true, data: newProduct });
  } catch (error) {
    res.status(400).json({ success: false, data: error });
  }
});

app.put('/products/:id', (req, res) => {
  try {
    const product = products.find(prod => prod._id == req.params.id && !prod.isDelete);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    product.description = req.body.description || product.description;
    product.category = req.body.category || product.category;
    product.updatedAt = new Date();
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(400).json({ success: false, data: error });
  }
});

app.delete('/products/:id', (req, res) => {
  try {
    const product = products.find(prod => prod._id == req.params.id && !prod.isDelete);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    product.isDelete = true;
    product.updatedAt = new Date();
    res.json({ 
      success: true, 
      data: product, 
      message: 'Product marked as deleted successfully' 
    });
  } catch (error) {
    res.status(404).json({ success: false, data: error });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('API Endpoints:');
  console.log('Categories: GET/POST/PUT/DELETE http://localhost:3000/categories');
  console.log('Products: GET/POST/PUT/DELETE http://localhost:3000/products');
});