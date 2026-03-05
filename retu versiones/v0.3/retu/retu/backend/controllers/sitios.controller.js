const Sitio = require("../models/sitio.model");

const useMock = process.env.USE_MOCK === "true";

let mockData = [
  {
    _id: "1234567890",
    nombre: "Lugar #1",
    descripcion: "Descripción del lugar",
    ubicacion: "Ubicación del lugar",
    puntuacion: 4.5,
    propietario_id: "654321",
  },
  {
    _id: "0987654321",
    nombre: "Lugar #2",
    descripcion: "Descripción del lugar",
    ubicacion: "Ubicación del lugar",
    puntuacion: 3.8,
    propietario_id: "654321",
  },
];

// Obtener todos los sitios turísticos
exports.obtenerSitios = async (req, res) => {
  try {
    if (useMock) return res.json(mockData);

    const sitios = await Sitio.find();
    res.json(sitios);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los sitios turísticos" });
  }
};

// Crear un nuevo sitio
exports.crearSitio = async (req, res) => {
  try {
    if (useMock) {
      const nuevoSitio = { ...req.body, id: Date.now().toString() };
      mockData.push(nuevoSitio);
      return res.status(201).json(nuevoSitio);
    }

    let { propietario_id, ...restoDatos } = req.body;

    if (!mongoose.Types.ObjectId.isValid(propietario_id)) {
      propietario_id = new mongoose.Types.ObjectId();
    }

    const nuevoSitio = new Sitio({
      ...restoDatos,
      propietario_id,
    });

    const sitioGuardado = await nuevoSitio.save();
    res.status(201).json(sitioGuardado);
  } catch (error) {
    console.error("Error al crear sitio:", error);
    res.status(400).json({ mensaje: "Error al crear el sitio turístico" });
  }
};

// Actualizar sitio
exports.actualizarSitio = async (req, res) => {
  try {
    if (useMock) {
      const index = mockData.findIndex((s) => s._id === req.params.id);
      if (index === -1)
        return res.status(404).json({ error: "Sitio no encontrado (mock)" });

      mockData[index] = { ...mockData[index], ...req.body };
      return res.status(200).json(mockData[index]);
    }

    const sitioActualizado = await Sitio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!sitioActualizado)
      return res.status(404).json({ error: "Sitio no encontrado" });
    res.status(200).json(sitioActualizado);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el sitio" });
  }
};

// Eliminar sitio
exports.eliminarSitio = async (req, res) => {
  try {
    console.log("ID recibido para eliminar:", req.params.id); // 👈

    if (useMock) {
      const index = mockData.findIndex((s) => s._id === req.params.id);
      console.log("Índice encontrado:", index); // 👈

      if (index === -1)
        return res.status(404).json({ error: "Sitio no encontrado (mock)" });

      mockData.splice(index, 1);
      return res
        .status(200)
        .json({ mensaje: "Sitio eliminado correctamente (mock)" });
    }

    const eliminado = await Sitio.findByIdAndDelete(req.params.id);
    if (!eliminado)
      return res.status(404).json({ error: "Sitio no encontrado" });
    res.status(200).json({ mensaje: "Sitio eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el sitio" });
  }
};
