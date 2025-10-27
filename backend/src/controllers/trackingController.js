const db = require('../config/memoryDB');

async function createTrack(req, res){
  const { title, description, location, status } = req.body;
  try {
    const track = db.tracks.create({ title, description, location, status: status || 'pending', owner: req.user._id });
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getTracks(req, res){
  try {
    const tracks = db.tracks.find({ owner: req.user._id });
    res.json(tracks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getTrack(req, res){
  try {
    const track = db.tracks.findOne({ _id: req.params.id, owner: req.user._id });
    if(!track) return res.status(404).json({ message: 'Not found' });
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function updateTrack(req, res){
  try {
    const track = db.tracks.update({ _id: req.params.id, owner: req.user._id }, req.body);
    if(!track) return res.status(404).json({ message: 'Not found' });
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function deleteTrack(req, res){
  try {
    const track = db.tracks.delete({ _id: req.params.id, owner: req.user._id });
    if(!track) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { createTrack, getTracks, getTrack, updateTrack, deleteTrack };
