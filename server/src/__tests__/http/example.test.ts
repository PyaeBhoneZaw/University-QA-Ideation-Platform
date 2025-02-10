import request from 'supertest';
import { buildApp } from '../../app';
import { type Express } from 'express';
import { DataSource } from 'typeorm';
import prisma from '../../prisma';

describe('GET /health', () => {
  let app: Express;

  beforeAll(() => {
    app = buildApp();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('should return 200 OK', async () => {
    await request(app).get('/health').expect(200).expect('OK');
  });
});
