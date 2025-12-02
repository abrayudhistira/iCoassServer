const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('hasildiagnosis', {
    idDiagnosis: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    kdGejala: {
      type: DataTypes.CHAR(5),
      allowNull: false
    },
    namaGejala: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    kdPenyakit: {
      type: DataTypes.CHAR(5),
      allowNull: false
    },
    namaPenyakit: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'hasildiagnosis',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "idDiagnosis" },
        ]
      },
      {
        name: "kdGejala",
        using: "BTREE",
        fields: [
          { name: "kdGejala" },
        ]
      },
      {
        name: "kdPenyakit",
        using: "BTREE",
        fields: [
          { name: "kdPenyakit" },
        ]
      },
    ]
  });
};
