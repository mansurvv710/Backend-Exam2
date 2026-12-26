const path = require("path");
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "University Backend API",
            version: "1.0.0",
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                }
            },
            parameters: {
                Limit: {
                    in: "query",
                    name: "limit",
                    schema: {
                        type: "integer",
                        minimum: 1,
                        maximum: 100,
                        default: 50,
                    },
                    description: "Items per page (default 50, maximum 100)",
                },
                Page: {
                    in: "query",
                    name: "page",
                    schema: {
                        type: "integer",
                        minimum: 1,
                        default: 1,
                    },
                    description: "Page number",
                },
                Offset: {
                    in: "query",
                    name: "offset",
                    schema: {
                        type: "integer",
                        minimum: 0,
                    },
                    description: "Offset (overrides page)",
                },
            },
        }
    },
    apis: [path.join(__dirname, "../routes/*.js").replace(/\\/g, "/")]
};

const swaggerSpec = swaggerJsDoc(options);

const setupSwagger = (app) => {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

module.exports = { setupSwagger };
