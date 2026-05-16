# KleBA_ML API

This project contains a gateway (human-machine interface), developed for demonstration
and evaluation purposes for the IGF project KleBA_ML.

The project contains a back end application based on Node.js. JavaScript contents are
written in TypeScript.

The project is based on GFaI's modular Atlas framework.

## Setup Environment

### Node.js

Download and install Node.js from https://nodejs.org/en/download. It contains the needed
package manager npm. Make sure Node.js binaries are available in your PATH.

Then follow the GitLab link to the page of the Atlas framework.

https://gitlab.gfaiev.de/gfai/webapps/atlas

Installation instructions for Atlas can be found in the README there.

## Install Dependencies

```bash
npm install
```

## Dependencies

| Package            | Version | Description                                             |
| ------------------ | ------- | ------------------------------------------------------- |
| @gfai/atlas-core   | 0.2.3   | Core modules and utilities of the Atlas framework       |
| @gfai/atlas-data   | 0.3.3   | Data management and access layer in Atlas               |
| @libsql/client     | 0.15.15 | JavaScript client for interacting with LibSQL databases |
| bcryptjs           | 3.0.2   | Library to hash and compare passwords securely          |
| better-sqlite3     | 12.4.1  | High-performance SQLite3 bindings for Node.js           |
| dotenv             | 17.2.3  | Loads environment variables from a .env file            |
| drizzle-orm        | 0.44.6  | TypeScript ORM for SQL databases                        |
| express            | 5.1.0   | Web framework for Node.js                               |
| jsonwebtoken       | 9.0.2   | JSON Web Token implementation for authentication        |
| lodash             | 4.17.21 | Utility library for JavaScript (arrays, objects, etc.)  |
| npm-run-all        | 4.1.5   | Run multiple npm scripts in parallel or sequentially    |
| sqlite             | 5.1.1   | SQLite bindings for Node.js                             |
| sqlite3            | 5.1.7   | SQLite bindings for Node.js (classic version)           |
| swagger-ui-express | 5.0.1   | Middleware to serve Swagger API documentation           |
| tsx                | 4.20.6  | Fast TypeScript execution environment                   |
| yamljs             | 0.3.0   | YAML parser and stringifier for Node.js                 |
| zod                | 4.0.15  | TypeScript schema validation library                    |

## Dev Dependencies

| Package                   | Version | Description                                      |
| ------------------------- | ------- | ------------------------------------------------ |
| @types/bcryptjs           | 2.4.6   | Type definitions for bcryptjs                    |
| @types/better-sqlite3     | 7.6.13  | Type definitions for better-sqlite3              |
| @types/express            | 5.0.3   | Type definitions for Express                     |
| @types/jsonwebtoken       | 9.0.10  | Type definitions for jsonwebtoken                |
| @types/lodash             | 4.17.20 | Type definitions for lodash                      |
| @types/node               | 24.2.0  | Type definitions for Node.js runtime             |
| @types/swagger-ui-express | 4.1.8   | Type definitions for swagger-ui-express          |
| @types/yamljs             | 0.2.34  | Type definitions for yamljs                      |
| drizzle-kit               | 0.31.5  | CLI tool to generate and run database migrations |
| ts-node                   | 10.9.2  | Execute TypeScript files directly in Node.js     |
| typescript                | 5.9.2   | TypeScript language and compiler                 |

## Run Development

Before starting the server you need to generate or update the SQLite database schema.
Following command applies any changes to the database schema using Drizzle ORM:

**Generate new Migration & Update Database**

```bash
npm run db:generate
```

**Migrate Database Updates & Start Server**

```bash
npm run dev:full
```

**Migrate Database Updates only**

```bash
npm run db:migrate
```

# Domain-Driven-Design Layout

The layout is mainly structured into four main layers and one other layer for shared items such as express types and logger:

- application
- domain
- infrastructure
- presentation
- shared

```
kleba_ml-api
├── docs
├── drizzle
├── node_modules
├── src
│   ├── application
│   │   ├── errors
│   │   └── use-cases
│   ├── domain
│   │   ├── entities
│   │   ├── errors
│   │   ├── value-objects
│   │   └── zod-schemas
│   ├── infrastructure
│   │   ├── db
│   │   ├── drizzle-schemas
│   │   ├── errors
│   │   ├── eventstore
│   │   ├── repositories
│   │   └── utils
│   ├── presentation
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── routes
│   │   ├── swagger
│   │   └── utils
│   ├── shared
│   │   ├── types
│   │   └── utils
│   ├── app.ts
│   └── index.ts
├── .env
├── .gitignore
├── .npmrc
├── drizzle.config.ts
├── local.db
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
└── tsconfig.tsbuildinfo

kleba_ml-data
├── json
├── png
└── svg

kleba_ml-frontend
└── ...
```

---

## src\application\

| Component   | Files                                 |
| ----------- | ------------------------------------- |
| errors\     | ... application errors                |
| use-cases\  | ... for all domains and value-objects |

---

## src\domain\

| Component       | Files                                 |
| --------------- | ------------------------------------- |
| entities\       | ... domain errors                     |
| errors\         | ... for all domains and value-objects |
| value-objects\  | ... for helper tables                 |
| zod-schemas\    | ... for all domains and value-objects |

---

## src\infrastructure\

| Component         | Files                                 |
| ----------------- | ------------------------------------- |
| db\               | singelton-db.ts                       |
| drizzle-schemas\  | ... for all domains and value-objects |
| errors            | infrastructure errors                 |
| repositories\     | ... for all domains and value-objects |

---

## src\presentation\http\

| Component     | Files                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| controllers\  | ... for for all domains                                                                                             |
| middleware\   | ... attach-db-middleware.ts, attach-eventstore-middleware.ts, error-handler-middleware.ts, validation-middleware.ts |
| routes\       | ... for for all domains and value-objects                                                                           |
| swagger\      | ... for for all endpoints                                                                                           |
| utils\        | ... async-handler-util.ts                                                                                           |

---

## src\shared\types\

| Component    | Details                                      |
| ------------ | -------------------------------------------- |
| types\       | ... express.d.ts                             |
| eventstore\  | ... drizzle-event-store.ts, event-history.ts |
| utils\       | ... logger.ts                                |

## ER-Model

![ER Model](docs/er-diagrams/kleba-ml-er-model-en.png)

### Legend

The color scheme in the ER diagram represents different functional areas of the system:

- **Black** – User management
- **Blue** – Process management
- **Green** – Sample management
- **Red** – Project management
- **Dark Red** – Helper tables

---

## Examplary UML Sequence Diagram: Update Analysis

As an example the following sequence diagram illustrates the complete request flow for the PUT /analyses/:id endpoint within the KleBA ML REST API.
It shows how middleware, routing, the controller, the use-case layer, the repository, the BusinessObject and the event store interact to validate input, load existing data, apply updates, persist changes and record domain events. If interested in more information around UML there are more diagrams in docs/.

![UML Sequence Diagram](docs/sequence-diagrams/kleba-ml-sequence-en.png)

---
