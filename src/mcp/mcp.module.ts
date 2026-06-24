import { Module } from '@nestjs/common';
import { McpService } from './mcp.service';
import { ToolsModule } from './tools/tools.module';
import { McpHttpController } from './http/mcp-http.controller';

@Module({
  imports: [ToolsModule],
  controllers: [McpHttpController],
  providers: [McpService],
  exports: [McpService],
})
export class McpModule {}
