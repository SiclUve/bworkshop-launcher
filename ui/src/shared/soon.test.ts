import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSoon } from './soon.ts';

const web = { available: false, kinds: ['web'], status: 'beta' as const, webUrl: 'https://bworkshop.app/apps/x/' };

test('outil seulement web : pas « Bientôt »', () => assert.equal(isSoon(web), false));

test('« Bientôt » sans version web, en développement, ou si l’application manque', () => {
  assert.equal(isSoon({ ...web, webUrl: null }), true);
  assert.equal(isSoon({ ...web, status: 'en-developpement' }), true);
  assert.equal(isSoon({ ...web, kinds: ['application', 'web'] }), true);
});

test('outil installable : jamais « Bientôt »', () => {
  assert.equal(isSoon({ available: true, kinds: ['application'], status: 'stable', webUrl: null }), false);
});
