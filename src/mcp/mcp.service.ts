import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import type { AppConfig } from '../config/app.config';
import { ToolRegistry } from './tools/tool.registry';

@Injectable()
export class McpService implements OnModuleInit {
  private readonly logger = new Logger(McpService.name);
  private readonly server: Server;

  constructor(
    private readonly configService: ConfigService,
    private readonly toolRegistry: ToolRegistry,
  ) {
    this.server = this.buildServer();
  }

  onModuleInit(): void {
    this.attachHandlers(this.server);
  }

  /** HTTP 트랜스포트용: 요청마다 새 Server 인스턴스 반환 */
  createServer(): Server {
    const server = this.buildServer();
    this.attachHandlers(server);
    return server;
  }

  /** stdio 트랜스포트용: 앱 컨텍스트에서 호출 */
  async start(): Promise<void> {
    const transport = new StdioServerTransport();
    // stdio 서버는 stdout을 JSON-RPC 통신에 사용하므로 stderr로 출력합니다
    process.stderr.write('[McpService] Connecting via stdio transport...\n');
    await this.server.connect(transport);
    process.stderr.write('[McpService] MCP Server is ready and listening on stdio\n');
  }

  private buildServer(): Server {
    const config = this.configService.get<AppConfig>('app');

    return new Server(
      {
        name: config?.mcpServerName ?? 'mcp-bithumb',
        version: config?.mcpServerVersion ?? '1.0.0',
      },
      {
        capabilities: { tools: {} },
      },
    );
  }

  private attachHandlers(server: Server): void {
    server.setRequestHandler(ListToolsRequestSchema, () => {
      const tools = this.toolRegistry.getToolDefinitions();
      this.logger.debug(`Listing ${tools.length} tool(s)`);
      return { tools };
    });

    server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      this.logger.log(`Calling tool: ${name}`);
      this.logger.debug(`Arguments: ${JSON.stringify(args)}`);

      const result = await this.toolRegistry.executeTool(name, args ?? {});
      this.logger.debug(`Result: ${JSON.stringify(result)}`);
      return result;
    });
  }
}
