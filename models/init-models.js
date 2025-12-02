var DataTypes = require("sequelize").DataTypes;
var _gejala = require("./gejala");
var _hasildiagnosis = require("./hasildiagnosis");
var _kategorigigi = require("./kategorigigi");
var _kategorigusi = require("./kategorigusi");
var _login = require("./login");
var _messages = require("./messages");
var _penyakit = require("./penyakit");

function initModels(sequelize) {
  var gejala = _gejala(sequelize, DataTypes);
  var hasildiagnosis = _hasildiagnosis(sequelize, DataTypes);
  var kategorigigi = _kategorigigi(sequelize, DataTypes);
  var kategorigusi = _kategorigusi(sequelize, DataTypes);
  var login = _login(sequelize, DataTypes);
  var messages = _messages(sequelize, DataTypes);
  var penyakit = _penyakit(sequelize, DataTypes);

  kategorigigi.belongsTo(gejala, { as: "kdGelaja_gejala", foreignKey: "kdGelaja"});
  gejala.hasMany(kategorigigi, { as: "kategorigigis", foreignKey: "kdGelaja"});
  kategorigusi.belongsTo(gejala, { as: "kdGelaja_gejala", foreignKey: "kdGelaja"});
  gejala.hasMany(kategorigusi, { as: "kategorigusis", foreignKey: "kdGelaja"});

  return {
    gejala,
    hasildiagnosis,
    kategorigigi,
    kategorigusi,
    login,
    messages,
    penyakit,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
