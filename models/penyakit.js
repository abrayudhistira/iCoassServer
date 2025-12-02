const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('penyakit', {
    kdPenyakit: {
      type: DataTypes.CHAR(5),
      allowNull: false,
      primaryKey: true
    },
    namaPenyakit: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'penyakit',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "kdPenyakit" },
        ]
      },
    ]
  });
};
