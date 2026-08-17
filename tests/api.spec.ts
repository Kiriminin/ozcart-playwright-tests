import { test, expect } from '@playwright/test';

const BASE_URL = 'https://petstore.swagger.io/v2';
function generatePetId() {
  return Date.now() * 1000 + Math.floor(Math.random() * 1000);
}

test.describe('Swagger Petstore API', () => {

  test('API-01 Create Pet and validate response', async ({ request }) => {
    const petId = generatePetId();

    const petData = {
      id: petId,
      category: {
        id: 1,
        name: 'Dogs',
      },
      name: `AQA-Test-Pet-${petId}`,
      photoUrls: [
        'https://example.com/pet.jpg',
      ],
      tags: [
        {
          id: 1,
          name: 'qa-test',
        },
      ],
      status: 'available',
    };

    const response = await request.post(`${BASE_URL}/pet`, {
      data: petData,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(petId);
    expect(body.name).toBe(petData.name);
    expect(body.status).toBe('available');
    expect(body.category).toEqual(petData.category);
    expect(body.tags).toEqual(petData.tags);
    expect(body.photoUrls).toEqual(petData.photoUrls);
  });

  test('API-02 Create and retrieve Pet by dynamic ID', async ({ request }) => {
  const petId = generatePetId();

  const petData = {
    id: petId,
    category: {
      id: 1,
      name: 'Dogs',
    },
    name: `AQA-Retrieve-Pet-${petId}`,
    photoUrls: [
      'https://example.com/pet.jpg',
    ],
    tags: [
      {
        id: 1,
        name: 'qa-test',
      },
    ],
    status: 'available',
  };

  const createResponse = await request.post(`${BASE_URL}/pet`, {
    data: petData,
  });

  expect(createResponse.status()).toBe(200);

  const getResponse = await request.get(`${BASE_URL}/pet/${petId}`);

  expect(getResponse.status()).toBe(200);

  const body = await getResponse.json();

  expect(body.id).toBe(petId);
  expect(body.name).toBe(petData.name);
  expect(body.status).toBe(petData.status);
  expect(body.category).toEqual(petData.category);
  expect(body.tags).toEqual(petData.tags);
  expect(body.photoUrls).toEqual(petData.photoUrls);
});
test('API-03 Delete Pet and verify it is no longer available', async ({ request }) => {
  const petId = generatePetId();

  const petData = {
    id: petId,
    category: {
      id: 1,
      name: 'Dogs',
    },
    name: `AQA-Delete-Pet-${petId}`,
    photoUrls: [
      'https://example.com/pet.jpg',
    ],
    tags: [
      {
        id: 1,
        name: 'qa-test',
      },
    ],
    status: 'available',
  };

  const createResponse = await request.post(`${BASE_URL}/pet`, {
    data: petData,
  });

  expect(createResponse.status()).toBe(200);

  const deleteResponse = await request.delete(`${BASE_URL}/pet/${petId}`);

  expect(deleteResponse.status()).toBe(200);

  const deleteBody = await deleteResponse.json();

  expect(deleteBody.message).toBe(String(petId));

  const getResponse = await request.get(`${BASE_URL}/pet/${petId}`);

  expect(getResponse.status()).toBe(404);

  const getBody = await getResponse.json();

  expect(getBody.message).toBe('Pet not found');
});
});