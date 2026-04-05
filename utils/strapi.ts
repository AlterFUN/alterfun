import { strapi } from '@strapi/client';

export const strapiClient = strapi({
  baseURL: process.env.STRAPI_URL || 'http://localhost:1337/api',
  auth: process.env.STRAPI_API_TOKEN,
});
