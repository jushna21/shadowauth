module.exports = (sequelize, DataTypes) => {
  return sequelize.define("TrustLog", {
    userId: DataTypes.INTEGER,
    trustScore: DataTypes.FLOAT,
    action: DataTypes.STRING
  });
};
