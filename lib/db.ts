import sql from "mssql";

const config: sql.config = {
  user: process.env.MSSQL_MANILAL_USER,
  password: process.env.MSSQL_MANILAL_PASSWORD,
  database: process.env.MSSQL_MANILAL_DATABASE,
  server: process.env.MSSQL_MANILAL_HOST!,
  port: parseInt(process.env.MSSQL_MANILAL_PORT ?? "1433", 10),
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
  options: {
    encrypt: false,               // SQL Server 2008 R2 does not support TLS
    trustServerCertificate: true,
    enableArithAbort: true,
  },
};

let pool: sql.ConnectionPool | null = null;

export async function getPool(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) return pool;
  pool = await sql.connect(config);
  return pool;
}
