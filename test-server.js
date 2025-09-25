// Test file - Simple server without MongoDB for testing
var express = require('express');
var app = express();

app.use(express.json());

// Mock data for testing
let categories = [
  { _id: '1', name: 'Electronics', isDelete: false },
  { _id: '2', name: 'Books', isDelete: false }
];

let products = [
  { _id: '1', name: 'iPhone', price: 999, description: 'Smartphone', category: 'Electronics', isDelete: false },
  { _id: '2', name: 'Laptop', price: 1500, description: 'Gaming laptop', category: 'Electronics', isDelete: false }
];

// Categories endpoints
app.get('/categories', (req, res) => {
  res.json({
    success: true,
    data: categories.filter(cat => !cat.isDelete)
  });
});

app.get('/categories/:id', (req, res) => {
  const category = categories.find(cat => cat._id === req.params.id && !cat.isDelete);
  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  res.json({ success: true, data: category });
});

app.post('/categories', (req, res) => {
  const newCategory = {
    _id: (categories.length + 1).toString(),
    name: req.body.name,
    isDelete: false
  };
  categories.push(newCategory);
  res.json({ success: true, data: newCategory });
});

app.put('/categories/:id', (req, res) => {
  const category = categories.find(cat => cat._id === req.params.id && !cat.isDelete);
  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  category.name = req.body.name;
  res.json({ success: true, data: category });
});

app.delete('/categories/:id', (req, res) => {
  const category = categories.find(cat => cat._id === req.params.id && !cat.isDelete);
  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  category.isDelete = true;
  res.json({ success: true, data: category, message: 'Category marked as deleted successfully' });
});

// Products endpoints
app.get('/products', (req, res) => {
  res.json({
    success: true,
    data: products.filter(prod => !prod.isDelete)
  });
});

app.get('/products/:id', (req, res) => {
  const product = products.find(prod => prod._id === req.params.id && !prod.isDelete);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

app.post('/products', (req, res) => {
  const newProduct = {
    _id: (products.length + 1).toString(),
    name: req.body.name,
    price: req.body.price,
    description: req.body.description,
    category: req.body.category,
    isDelete: false
  };
  products.push(newProduct);
  res.json({ success: true, data: newProduct });
});

app.put('/products/:id', (req, res) => {
  const product = products.find(prod => prod._id === req.params.id && !prod.isDelete);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  product.name = req.body.name || product.name;
  product.price = req.body.price || product.price;
  product.description = req.body.description || product.description;
  product.category = req.body.category || product.category;
  res.json({ success: true, data: product });
});

app.delete('/products/:id', (req, res) => {
  const product = products.find(prod => prod._id === req.params.id && !prod.isDelete);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  product.isDelete = true;
  res.json({ success: true, data: product, message: 'Product marked as deleted successfully' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Test server running on http://localhost:${PORT}`);
});