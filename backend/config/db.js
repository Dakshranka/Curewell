const dotenv = require("dotenv");
const path = require("path");
const { Sequelize } = require("sequelize");
const mysql = require("mysql2/promise");

dotenv.config({ path: path.join(__dirname, "config.env") });

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    dialect: process.env.DB_DIALECT || "mysql",
    logging: process.env.DB_LOGGING === "true" ? console.log : false
  }
);

const createDatabaseIfNotExists = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``
  );
  await connection.end();
  console.log(`Database ensured: ${process.env.DB_NAME}`);
};

const connectAndSync = async () => {
  await createDatabaseIfNotExists();
  await sequelize.authenticate();
  console.log("Database connected successfully.");

  await sequelize.sync({ alter: process.env.DB_SYNC_ALTER === "true" });
  console.log("Database synchronized.");

  await sequelize.query("ALTER TABLE doctors AUTO_INCREMENT = 1001");
  await sequelize.query("ALTER TABLE surgeries AUTO_INCREMENT = 5000");
};

module.exports = {
  sequelize,
  connectAndSync
};
