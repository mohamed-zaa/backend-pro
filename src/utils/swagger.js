
import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'Personal Finance Tracker API',
      version: '1.0.0',
      description: 'REST API for managing personal income, expenses, users and profile pictures'
    },

    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local Development Server'
      }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },

  apis: ['./src/routes/*.js']
};

export const swaggerSpec = swaggerJSDoc(options);
