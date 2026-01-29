import Mobile from '../models/Mobile.js';

// Get all mobiles
export const getAllMobiles = async (req, res) => {
  try {
    const mobiles = await Mobile.find().sort({ dateAdded: -1 });
    res.status(200).json({ success: true, data: mobiles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single mobile
export const getMobile = async (req, res) => {
  try {
    const mobile = await Mobile.findById(req.params.id);
    if (!mobile) {
      return res.status(404).json({ success: false, message: 'Mobile not found' });
    }
    res.status(200).json({ success: true, data: mobile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create mobile
export const createMobile = async (req, res) => {
  try {
    const mobile = await Mobile.create(req.body);
    res.status(201).json({ success: true, data: mobile });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update mobile
export const updateMobile = async (req, res) => {
  try {
    const mobile = await Mobile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!mobile) {
      return res.status(404).json({ success: false, message: 'Mobile not found' });
    }
    res.status(200).json({ success: true, data: mobile });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete mobile
export const deleteMobile = async (req, res) => {
  try {
    const mobile = await Mobile.findByIdAndDelete(req.params.id);
    if (!mobile) {
      return res.status(404).json({ success: false, message: 'Mobile not found' });
    }
    res.status(200).json({ success: true, message: 'Mobile deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
