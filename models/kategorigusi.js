const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('kategorigusi', {
    idKategori: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    namaKategori: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    kdGelaja: {
      type: DataTypes.CHAR(5),
      allowNull: false,
      references: {
        model: 'gejala',
        key: 'kdGejala'
      }
    },
    namaGejala: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'kategorigusi',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "idKategori" },
        ]
      },
      {
        name: "kdGelaja",
        using: "BTREE",
        fields: [
          { name: "kdGelaja" },
        ]
      },
    ]
  });
};
