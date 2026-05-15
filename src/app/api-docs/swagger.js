export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "Mi API Next.js",
    version: "1.0.0",
    description: "Documentación de la API con Swagger",
  },
  paths: {
    "/api/products": {
      get: {
        summary: "Obtener todos los productos",
        description: "Devuelve una lista de todos los productos disponibles",
        responses: {
          200: {
            description: "Lista de productos obtenida correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "integer", example: 1 },
                      name: { type: "string", example: "Laptop" },
                      price: { type: "integer", example: 1000 },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/product": {
      post: {
        summary: "Crear un nuevo producto",
        description: "Agrega un nuevo producto a la lista",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", example: "Monitor" },
                  price: { type: "integer", example: 200 },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Producto agregado correctamente" },
          400: { description: "Nombre y precio son requeridos" },
          500: { description: "Error en la solicitud" },
        },
      },
    },
    "/api/users": {
      get: {
        summary: "Obtener todos los usuarios",
        description: "Devuelve una lista de todos los usuarios registrados",
        responses: {
          200: {
            description: "Lista de usuarios obtenida correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "integer", example: 1 },
                      name: { type: "string", example: "Juan Pérez" },
                      email: { type: "string", example: "juan@example.com" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};
