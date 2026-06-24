import { z } from 'zod';

/**
 * ping 툴 입력 스키마
 *
 * Zod 스키마로 입력 유효성 검사와 타입 추론을 동시에 처리합니다.
 * 새 툴을 만들 때 이 파일을 복사하여 수정하세요.
 */
export const PingInputSchema = z.object({
  message: z.string().min(1).describe('Echo할 메시지'),
});

export type PingInput = z.infer<typeof PingInputSchema>;

export interface PingOutput {
  pong: string;
  receivedAt: string;
}
