import { test, expect } from '@playwright/test';

/**
 * REST API Validation Tests
 * 
 * Demonstrates API testing capabilities using Playwright's request context.
 * Tests validate against reqres.in — a publicly available REST API.
 * 
 * Covers:
 * - GET requests with response body validation
 * - POST requests with payload verification
 * - PUT/PATCH update operations
 * - DELETE operations
 * - Status code assertions
 * - Response schema validation
 * - Error handling for invalid endpoints
 * 
 * @author Smit Soni
 */

const API_BASE = 'https://reqres.in/api';

test.describe('REST API Validation', () => {

  /* ── GET Operations ── */

  test('TC-API-001: GET /users — Should return paginated user list', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users?page=1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.page).toBe(1);
    expect(body.data).toBeDefined();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.per_page).toBeDefined();
    expect(body.total).toBeDefined();
  });

  test('TC-API-002: GET /users/:id — Should return single user with correct schema', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/2`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    const user = body.data;

    // Schema validation
    expect(user).toHaveProperty('id', 2);
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('first_name');
    expect(user).toHaveProperty('last_name');
    expect(user).toHaveProperty('avatar');

    // Type validation
    expect(typeof user.email).toBe('string');
    expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  test('TC-API-003: GET /users/:id — Should return 404 for non-existent user', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/9999`);
    expect(response.status()).toBe(404);
  });

  test('TC-API-004: GET /users — Should support pagination parameters', async ({ request }) => {
    const page1 = await request.get(`${API_BASE}/users?page=1`);
    const page2 = await request.get(`${API_BASE}/users?page=2`);

    const body1 = await page1.json();
    const body2 = await page2.json();

    expect(body1.page).toBe(1);
    expect(body2.page).toBe(2);

    // Different data on different pages
    const ids1 = body1.data.map((u: { id: number }) => u.id);
    const ids2 = body2.data.map((u: { id: number }) => u.id);
    expect(ids1).not.toEqual(ids2);
  });

  /* ── POST Operations ── */

  test('TC-API-005: POST /users — Should create a new user', async ({ request }) => {
    const payload = {
      name: 'Smit Soni',
      job: 'Sr. Quality Assurance Analyst',
    };

    const response = await request.post(`${API_BASE}/users`, {
      data: payload,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.id).toBeDefined();
    expect(body.createdAt).toBeDefined();
  });

  test('TC-API-006: POST /register — Should register user successfully', async ({ request }) => {
    const response = await request.post(`${API_BASE}/register`, {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'pistol',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBeDefined();
    expect(body.token).toBeDefined();
  });

  test('TC-API-007: POST /register — Should fail registration without password', async ({ request }) => {
    const response = await request.post(`${API_BASE}/register`, {
      data: {
        email: 'eve.holt@reqres.in',
      },
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body.error).toBe('Missing password');
  });

  test('TC-API-008: POST /login — Should login successfully', async ({ request }) => {
    const response = await request.post(`${API_BASE}/login`, {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'cityslicka',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.token).toBeDefined();
    expect(typeof body.token).toBe('string');
  });

  test('TC-API-009: POST /login — Should fail login without password', async ({ request }) => {
    const response = await request.post(`${API_BASE}/login`, {
      data: {
        email: 'eve.holt@reqres.in',
      },
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body.error).toBe('Missing password');
  });

  /* ── PUT / PATCH Operations ── */

  test('TC-API-010: PUT /users/:id — Should update user completely', async ({ request }) => {
    const payload = {
      name: 'Smit Soni Updated',
      job: 'QA Engineering Manager',
    };

    const response = await request.put(`${API_BASE}/users/2`, {
      data: payload,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.updatedAt).toBeDefined();
  });

  test('TC-API-011: PATCH /users/:id — Should partially update user', async ({ request }) => {
    const response = await request.patch(`${API_BASE}/users/2`, {
      data: {
        job: 'Director of Quality Engineering',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.job).toBe('Director of Quality Engineering');
    expect(body.updatedAt).toBeDefined();
  });

  /* ── DELETE Operations ── */

  test('TC-API-012: DELETE /users/:id — Should delete user successfully', async ({ request }) => {
    const response = await request.delete(`${API_BASE}/users/2`);
    expect(response.status()).toBe(204);
  });

  /* ── Response Time Validation ── */

  test('TC-API-013: GET /users — Should respond within acceptable time', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(`${API_BASE}/users?page=1`);
    const duration = Date.now() - startTime;

    expect(response.status()).toBe(200);
    // API should respond within 5 seconds
    expect(duration).toBeLessThan(5000);
  });

  /* ── Content-Type Validation ── */

  test('TC-API-014: Should return JSON content type', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/1`);
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');
  });
});
