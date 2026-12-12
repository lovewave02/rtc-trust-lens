# 2026-12-12 점검 2

기준 커밋 `3cda3c2be29e0637cbe91ea329396dccd7f2e9eb`

검증 대상 · 음의 네트워크 측정치가 신뢰 점수 상한을 넘는 오류

오류 수정 0건. 지정한 회귀 조건과 전체 검사를 통과했습니다.

GitHub에서 열린 이슈의 오류 관련 제목·라벨과 main 푸시의 최근 완료 CI 최대 100건을 조회했습니다. 이 범위의 미해결 신호는 0건입니다.

- `npm ci --offline --no-audit --no-fund` · 종료 0 · 1.2초
- `npm test -- tests/portfolio_boundary.test.ts` · 종료 0 · 0.8초 · 1 passed, 1 passed
- `npm test -- tests/portfolio_flow.test.ts` · 종료 0 · 0.8초 · 1 passed, 1 passed
- `npm test` · 종료 0 · 0.8초 · 3 passed, 4 passed
- `npm run build` · 종료 0 · 1.7초

## 독립 경계 조건

```typescript
import { expect, it } from 'vitest';
import { normalizeNetworkScore, computeTrustMetrics } from '../src/metrics.js';

it('portfolio boundary', () => {
  expect(computeTrustMetrics(0,5,300).integrityState).toBe('ok');
  expect(computeTrustMetrics(0,11,300).integrityState).toBe('warning');
  expect(computeTrustMetrics(0,12,300).integrityState).toBe('critical');
});
```
