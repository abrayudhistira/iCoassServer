const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('gejala', {
    kdGejala: {
      type: DataTypes.CHAR(5),
      allowNull: false,
      primaryKey: true
    },
    namaGejala: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'gejala',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "kdGejala" },
        ]
      },
    ]
  });
};
