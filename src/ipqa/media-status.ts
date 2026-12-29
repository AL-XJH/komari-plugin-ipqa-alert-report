export type MediaUnlockState = 'unlocked' | 'dns' | 'limited' | 'blocked' | 'unknown';

const neutral = /无\s*ipv6|\bno\s*ipv6\b/i;
const blocked = /未解锁|不解锁|失败|屏蔽|不支持|无法|中国|禁会员|^(?:no|noprem|china|blocked?|failed|unsupported)\b|not\s+(?:unlocked|supported|available)/i;
const limited = /仅自制|仅网页|仅APP|originals|nf\.only|webonly|apponly|机房|\bidc\b|待支持|pending|受约束|\blimited\b|需验证|\bcaptcha\b|只读|\brdonly\b/i;
const positive = /解锁|\b(?:yes|native|unlocked)\b/i;
const dns = /dns|代理解锁|\bproxy\b/i;

const AI_SERVICE_KEYWORDS = ['chatgpt', 'claude', 'openai', 'gemini', 'bard', 'copilot', 'metaai', 'grok', 'anthropic', 'xai'] as const;

export function isAiServiceName(serviceName: string): boolean {
  const normalized = (serviceName || '').toLowerCase().replace(/[\s\-_+.]/g, '');
  return AI_SERVICE_KEYWORDS.some(keyword => normalized.includes(keyword));
}

export function classifyMediaUnlock(service?: { status?: string; [key: string]: unknown }) {
  const status = typeof service?.status === 'string' ? service.status.trim() : '';
  const type = service?.Type ?? service?.type ?? '';
  let state: MediaUnlockState = 'unknown';
  if (neutral.test(status)) state = 'unknown';
  else if (blocked.test(status)) state = 'blocked';
  else if (limited.test(status)) state = 'limited';
  else if (positive.test(status)) state = dns.test(`${type} ${status}`) ? 'dns' : 'unlocked';
  return { ...service, state, unlocked: state === 'unlocked' || state === 'dns' || state === 'limited' };
}
