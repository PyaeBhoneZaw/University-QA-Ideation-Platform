import request from 'supertest';
import { buildApp } from '../../app';
import { type Express } from 'express';
import { DataSource } from 'typeorm';
import { User } from '../../entities/user.entity';

// TODO: Refactor into a separate file
const dataSource = new DataSource({
  type: 'postgres',
  url: 'postgres://postgres:password@localhost:5432/ewsd-test',
  entities: [User],
  synchronize: true,
});

describe('GET /health', () => {
  let app: Express;

  beforeAll(() => {
    app = buildApp({ dataSource });
  });

  afterAll(async () => {
    await dataSource.destroy();
  });

  it('should return 200 OK', async () => {
    await request(app).get('/health').expect(200).expect('OK');
  });
});
