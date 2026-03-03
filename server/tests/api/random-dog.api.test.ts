import {describe, expect, test} from 'vitest'

const BACKEND_URL = 'http://localhost:5002';

describe('API tests - Dogs', () => {
  // TEST 1: Positive API test - Random dog image
  test('Test 1: GET /api/dogs/random returns random dog image', async () => {
    const res = await fetch(`${BACKEND_URL}/api/dogs/random`);
    
    expect(res.status).toBe(200);
    
    const body = await res.json();
    
    // Verify the response structure matches your DogResponse interface
    expect(body.success).toBe(true);
    expect(body.data).toBeDefined();
    expect(body.data).toHaveProperty('imageUrl');
    expect(typeof body.data.imageUrl).toBe('string');
  }),

   test('Test 2: GET /api/dogs/invalid returns invalid ', async () => {
    const res = await fetch(`${BACKEND_URL}/api/dogs/invalid`);
    
    expect(res.status).toBe(404);
    
    const body = await res.json();
    
    // Verify the response structure matches your DogResponse interface
 expect(body).toHaveProperty('error');
    expect(body.error).toBeTruthy();
    expect(typeof body.error).toBe('string');

  });
});

 