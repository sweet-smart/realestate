import Property from "../models/Property.js";

export const createProperty = async (req, res) => {
  try {
    const { title, price, location, size, description } = req.body;
    const property = await Property.create({
      title,
      price,
      location,
      size,
      description,
      createdBy: req.user._id,
    });
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
