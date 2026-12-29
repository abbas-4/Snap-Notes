import { expect, it } from 'vitest';
import { contentSecurityPolicy } from './csp';

it('allows only this site, with no inline scripts, eval or wildcards', () => {
  expect(contentSecurityPolicy).toContain("script-src 'self';");
  expect(contentSecurityPolicy).toContain("connect-src 'self';");
  expect(contentSecurityPolicy).toContain("object-src 'none'");
  expect(contentSecurityPolicy).not.toMatch(/unsafe-inline|unsafe-eval|\*|https?:/);
});
