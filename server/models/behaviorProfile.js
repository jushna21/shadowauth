module.exports = (sequelize, DataTypes) => {
  return sequelize.define("BehaviorProfile", {
    userId: DataTypes.INTEGER,
    avgTypingSpeed: DataTypes.FLOAT,
    avgMouseSpeed: DataTypes.FLOAT
  });
};
