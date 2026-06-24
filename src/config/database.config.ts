import { registerAs } from '@nestjs/config';

/**
 * 지원 드라이버:
 *   PostgreSQL — npm install pg
 *   MySQL/MariaDB — npm install mysql2
 *   SQLite — npm install better-sqlite3
 *   MSSQL — npm install mssql
 */
export type SupportedDbType = 'postgres' | 'mysql' | 'mariadb' | 'sqlite' | 'mssql';

export interface DatabaseConfig {
  type: SupportedDbType;
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  /** 엔티티 변경 시 스키마 자동 반영 — 개발 전용, 운영에서는 반드시 false */
  synchronize: boolean;
  /** SQL 로깅 활성화 여부 */
  logging: boolean;
}

export default registerAs(
  'database',
  (): DatabaseConfig => ({
    type: (process.env.DB_TYPE as SupportedDbType) ?? 'mariadb',
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    database: process.env.DB_NAME ?? 'mcp_bithumb',
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? '',
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
    logging: process.env.DB_LOGGING === 'true',
  }),
);
