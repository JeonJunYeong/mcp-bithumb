import type { CallToolResult, Tool } from '@modelcontextprotocol/sdk/types.js';

/**
 * 모든 MCP 툴이 구현해야 하는 추상 기반 클래스.
 *
 * ─ 새 툴 추가 방법 ─────────────────────────────────────────────
 * 1. 이 클래스를 상속하는 `XxxTool` 클래스를 만든다.
 * 2. `definition` getter에 툴 이름·설명·inputSchema를 정의한다.
 * 3. `execute` 메서드에 실제 비즈니스 로직을 구현한다.
 * 4. `ToolsModule`의 providers 배열에 추가한다.
 * 5. `ToolRegistry` 생성자의 registerTools 호출에 추가한다.
 * ──────────────────────────────────────────────────────────────
 */
export abstract class BaseTool {
  abstract get definition(): Tool;

  abstract execute(args: Record<string, unknown>): Promise<CallToolResult>;

  get name(): string {
    return this.definition.name;
  }

  /** 성공 응답 헬퍼 — 텍스트 그대로 반환 */
  protected success(text: string): CallToolResult {
    return {
      content: [{ type: 'text', text }],
    };
  }

  /** 에러 응답 헬퍼 */
  protected error(message: string): CallToolResult {
    return {
      content: [{ type: 'text', text: `Error: ${message}` }],
      isError: true,
    };
  }
}
