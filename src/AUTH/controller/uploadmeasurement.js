const user = require("../../model/userschema");

exports.uploadMeasurement = async (req, res) => {
  try {
    const { height, chest, waist, hips } = req.body;
    const userId = req.params.userId;
    const imageUrl = req.file ? req.file.path : null;

    const User = await user.findById(userId);
    if (!User) return res.status(404).json({ message: 'User not found' });

    User.measurements = {
       height, 
       chest, 
       waist, 
       hips, 
       image: imageUrl 
      };
    await User.save();

    res.status(200).json({ message: 'Measurement saved', measurements: User.measurements });
  } catch (err) {
    res.status(500).json({ message: 'Measurement upload failed', error: err.message });
  }
};