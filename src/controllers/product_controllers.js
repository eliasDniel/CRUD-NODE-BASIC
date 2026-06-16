const Producto = require('../models/product');

// GET todos
const getAll = async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
};

// GET buscar por nombre o descripcion
const search = async (req, res) => {
  const { nombre } = req.query;
  const productos = await Producto.find({
    $or: [
      { nombre:      { $regex: nombre, $options: 'i' } },
      { descripcion: { $regex: nombre, $options: 'i' } },
    ]
  });
  res.json(productos);
};


// GET por id
const getById = async (req, res) => {
  const producto = await Producto.findById(req.params.id);
  if (!producto) return res.status(404).json({ message: 'No encontrado' });
  res.json(producto);
};

// POST crear
const create = async (req, res) => {
  const nuevo = new Producto(req.body);
  await nuevo.save();
  res.status(201).json(nuevo);
};

// PUT actualizar
const update = async (req, res) => {
  const actualizado = await Producto.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true } // retorna el doc ya actualizado
  );
  if (!actualizado) return res.status(404).json({ message: 'No encontrado' });
  res.json(actualizado);
};

// DELETE eliminar
const remove = async (req, res) => {
  await Producto.findByIdAndDelete(req.params.id);
  res.json({ message: 'Eliminado' });
};

module.exports = { getAll, search, getById, create, update, remove };