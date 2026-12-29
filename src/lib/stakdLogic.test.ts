import test from 'node:test';
import assert from 'node:assert/strict';
import { getAdaptivePixelRatio, resolveVisualTier } from './deviceTier';
import { clamp01, computeSculpturePose, dampScalar } from './scrollChoreography';
import { buildMailtoHref, validateContactForm } from './contactForm';

test('resolveVisualTier selects static for reduced motion, missing WebGL, or save-data', () => {
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: true, webglAvailable: true, hardwareConcurrency: 12 }),
    'static'
  );
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: false, webglAvailable: false, hardwareConcurrency: 12 }),
    'static'
  );
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: false, webglAvailable: true, saveData: true, hardwareConcurrency: 12 }),
    'static'
  );
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: false, webglAvailable: true, hardwareConcurrency: 2, deviceMemory: 8 }),
    'static'
  );
});

test('resolveVisualTier distinguishes mid and high performance tiers', () => {
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: false, webglAvailable: true, hardwareConcurrency: 4, deviceMemory: 8, viewportWidth: 1440 }),
    'mid'
  );
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: false, webglAvailable: true, hardwareConcurrency: 8, deviceMemory: 8, viewportWidth: 390 }),
    'mid'
  );
  assert.equal(
    resolveVisualTier({ prefersReducedMotion: false, webglAvailable: true, hardwareConcurrency: 8, deviceMemory: 8, viewportWidth: 1440 }),
    'high'
  );
});

test('getAdaptivePixelRatio caps DPR cleanly across tiers and software WebGL', () => {
  assert.equal(getAdaptivePixelRatio('high', true, 3), 1);
  assert.equal(getAdaptivePixelRatio('static', false, 3), 1);
  assert.equal(getAdaptivePixelRatio('mid', false, 3), 1.35);
  assert.equal(getAdaptivePixelRatio('high', false, 3), 1.75);
});

test('computeSculpturePose runs four-stage camera and layer choreography with clean reassembly', () => {
  const start = computeSculpturePose(0);
  const stage2 = computeSculpturePose(0.32);
  const stage3 = computeSculpturePose(0.6);
  const end = computeSculpturePose(1);

  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(2.2), 1);
  assert.equal(start.stage, 0);
  assert.equal(stage2.stage, 1);
  assert.equal(stage3.stage, 2);
  assert.equal(end.stage, 3);

  assert.ok(stage3.separation > start.separation, 'layers should separate through the reveal');
  assert.ok(end.separation <= 0.25 && end.separation < stage3.separation, 'layers should reassemble into a monolith at end');
  assert.ok(start.layers[3].y > start.layers[0].y, 'layer order must remain stacked bottom to top');
  assert.ok(stage3.camera.z < start.camera.z, 'camera should glide smoothly forward during reveal');
  assert.ok(Number.isFinite(dampScalar(0, 1, 8, 0.016)));
});

test('validateContactForm rejects empty or invalid submissions and formats mailto subject', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid',
    businessName: '',
    service: '',
    budget: '',
    description: 'short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.description);

  const validValues = {
    name: 'Alex Morgan',
    email: 'alex@example.com',
    businessName: 'Northline Co',
    service: 'Website Development',
    budget: '$5,000 – $15,000',
    description: 'We need a fast, responsive marketing site with strong SEO foundations.',
  };
  assert.deepEqual(validateContactForm(validValues), {});

  const mailto = buildMailtoHref(validValues);
  assert.ok(mailto.startsWith('mailto:techstakd@gmail.com?'));
  assert.ok(mailto.includes(encodeURIComponent('New STAKD Project Inquiry — Alex Morgan')));
  assert.ok(mailto.includes(encodeURIComponent('Website Development')));
  assert.ok(mailto.includes(encodeURIComponent('Northline Co')));
});
