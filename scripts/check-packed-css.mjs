import assert from 'node:assert/strict';
import postcss from 'postcss';

// The host app owns element defaults. Tailwind's universal --tw-* variables
// are safe here, but its Preflight reset must stay out of the UI package.
export function checkPackedCss(css) {
  const root = postcss.parse(css);
  const selectors = new Set();
  root.walkAtRules(rule => {
    assert.ok(!['tailwind', 'apply', 'import'].includes(rule.name), 'Uncompiled CSS: ' + rule);
  });
  root.walkRules(rule => {
    for (const selector of rule.selectors) {
      selectors.add(selector);
      if (['*', '::before', '::after', 'html', 'body', ':host', 'button', 'input', 'table', 'h1', 'p'].includes(selector)) {
        // Preserve the library's existing global scrollbar theme.
        rule.walkDecls(decl => assert.ok(decl.prop.startsWith('--tw-') ||
          (selector === '*' && ['scrollbar-color', 'scrollbar-width'].includes(decl.prop)),
          'Unexpected global style: ' + selector + ' ' + decl.prop));
      }
    }
  });
  for (const name of ['.sk-reference-status', '.sk-ref-actions', '.flex', '.grid', '.hidden']) {
    assert.ok(selectors.has(name), 'Missing packed selector: ' + name);
  }
}
