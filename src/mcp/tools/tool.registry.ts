import { Injectable, Logger } from '@nestjs/common';
import type { CallToolResult, Tool } from '@modelcontextprotocol/sdk/types.js';
import { BaseTool } from './base.tool';
import { PingTool } from './ping/ping.tool';
import { UsdtResultTool } from './order/usdt-result.tool';

@Injectable()
export class ToolRegistry {
  private readonly logger = new Logger(ToolRegistry.name);
  private readonly tools = new Map<string, BaseTool>();

  constructor(
    private readonly pingTool: PingTool,
    private readonly usdtResultTool: UsdtResultTool,
  ) {
    this.registerTools([
      this.pingTool,
      this.usdtResultTool,
    ]);
  }

  getToolDefinitions(): Tool[] {
    return Array.from(this.tools.values()).map((tool) => tool.definition);
  }

  async executeTool(name: string, args: Record<string, unknown>): Promise<CallToolResult> {
    const tool = this.tools.get(name);

    if (!tool) {
      const available = Array.from(this.tools.keys()).join(', ') || 'none';
      throw new Error(`Tool "${name}" not found. Available tools: ${available}`);
    }

    return tool.execute(args);
  }

  private registerTools(tools: BaseTool[]): void {
    for (const tool of tools) {
      this.tools.set(tool.name, tool);
      this.logger.log(`Registered tool: ${tool.name}`);
    }
  }
}
