import "dotenv/config";

function required(name) {
  if (process.env[name]) {
    return process.env[name];
  } else {
    throw new Error(`Missing ${name}`);
  }
}
const jwtSecret = required("JWT_SECRET");
if (jwtSecret.length < 32) {
  throw new Error("JWT Secret Key error");
}
export const env = {
  port: process.env.PORT || 3000,
  databaseHost: required("DB_HOST"),
  databasePort: required("DB_PORT"),
  databaseUser: required("DB_USER"),
  databasePassword: required("DB_PASSWORD"),
  databaseName: required("DB_NAME"),
  jwtSecret: jwtSecret,
  frontendURL: required("FRONTEND_URL"),
};
