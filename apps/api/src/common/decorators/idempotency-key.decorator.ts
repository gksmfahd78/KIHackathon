import { BadRequestException, createParamDecorator, ExecutionContext } from '@nestjs/common';

export const IdempotencyKey = createParamDecorator((_: unknown, context: ExecutionContext): string => {
  const request = context.switchToHttp().getRequest<{ headers: Record<string, string | undefined> }>();
  const key = request.headers['idempotency-key'];
  if (!key || key.length < 8 || key.length > 128) {
    throw new BadRequestException('A valid Idempotency-Key header is required');
  }
  return key;
});
