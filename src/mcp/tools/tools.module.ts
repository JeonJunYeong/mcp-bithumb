import { Module } from '@nestjs/common';
import { ToolRegistry } from './tool.registry';
import { PingTool } from './ping/ping.tool';
import { UsdtResultTool } from './order/usdt-result.tool';
import { OrderModule } from '../../order/order.module';

/**
 * ToolsModule — 모든 MCP 툴을 NestJS DI 컨테이너에 등록합니다.
 *
 * ─ 새 툴 추가 체크리스트 ───────────────────────────────────────
 * 1. src/mcp/tools/<name>/<name>.tool.ts  — BaseTool 구현
 * 2. src/mcp/tools/<name>/<name>.dto.ts   — Zod 스키마 & 타입
 * 3. 아래 providers 배열에 XxxTool 추가
 * 4. ToolRegistry 생성자의 registerTools 배열에도 추가
 * ──────────────────────────────────────────────────────────────
 */
@Module({
  imports: [OrderModule],
  providers: [
    PingTool,
    UsdtResultTool,
    ToolRegistry,
  ],
  exports: [ToolRegistry],
})
export class ToolsModule {}
