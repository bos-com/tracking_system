const users = [];
const tracks = [];

let userIdCounter = 1;
let trackIdCounter = 1;

const db = {
  users: {
    create: (data) => {
      const user = { _id: String(userIdCounter++), ...data, createdAt: new Date(), updatedAt: new Date() };
      users.push(user);
      return user;
    },
    findOne: (query) => {
      if(query.email) return users.find(u => u.email === query.email);
      if(query._id) return users.find(u => u._id === query._id);
      return null;
    },
    findById: (id) => users.find(u => u._id === id)
  },
  tracks: {
    create: (data) => {
      const track = { _id: String(trackIdCounter++), ...data, createdAt: new Date(), updatedAt: new Date() };
      tracks.push(track);
      return track;
    },
    find: (query) => {
      return tracks.filter(t => t.owner === query.owner).sort((a, b) => b.createdAt - a.createdAt);
    },
    findOne: (query) => {
      return tracks.find(t => t._id === query._id && t.owner === query.owner);
    },
    update: (query, data) => {
      const index = tracks.findIndex(t => t._id === query._id && t.owner === query.owner);
      if(index === -1) return null;
      tracks[index] = { ...tracks[index], ...data, updatedAt: new Date() };
      return tracks[index];
    },
    delete: (query) => {
      const index = tracks.findIndex(t => t._id === query._id && t.owner === query.owner);
      if(index === -1) return null;
      const deleted = tracks[index];
      tracks.splice(index, 1);
      return deleted;
    }
  }
};

module.exports = db;
