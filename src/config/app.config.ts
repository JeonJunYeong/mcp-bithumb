import { registerAs } from '@nestjs/config';

export interface AppConfig {
  mcpServerName: string;
  mcpServerVersion: string;
  nodeEnv: string;
  transport: 'stdio' | 'http';
  port: number;
}

export default registerAs(
  'app',
  (): AppConfig => ({
    mcpServerName: process.env.MCP_SERVER_NAME ?? 'mcp-bithumb',
    mcpServerVersion: process.env.MCP_SERVER_VERSION ?? '1.0.0',
    nodeEnv: process.env.NODE_ENV ?? 'development',
    transport: (process.env.TRANSPORT as 'stdio' | 'http') ?? 'stdio',
    port: parseInt(process.env.PORT ?? '3000', 10),
  }),
);
