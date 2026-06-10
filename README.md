# api_postgresql_connection

This project demonstrates how to build a simple Express API connected to a PostgreSQL database in two ways:

- `code.js`: uses the `pg` package directly and writes SQL queries manually.
- `ormcode.js`: uses Sequelize ORM and performs the same database operations through a model.

Both files expose the same API routes and operate on the same PostgreSQL table: `demotable`.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express | Creates HTTP API routes |
| PostgreSQL | Stores application data |
| pg | PostgreSQL driver used directly in `code.js` |
| Sequelize | ORM used in `ormcode.js` |

## Database Used

The code connects to a PostgreSQL database named `practicedb`.

Expected table:

```sql
CREATE TABLE demotable (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);
```

Data handled by the API:

| Column | Type | Description |
| --- | --- | --- |
| `id` | Integer | Unique record identifier |
| `name` | String | Name value stored for the record |

## API Operations

Both `code.js` and `ormcode.js` implement the same operations.

| Method | Endpoint | Operation | Request Body |
| --- | --- | --- | --- |
| `GET` | `/status` | Checks whether the API is running | None |
| `POST` | `/postData` | Inserts a new record | `{ "id": 1, "name": "Ashvi" }` |
| `GET` | `/fetchData` | Fetches all records | None |
| `GET` | `/fetchDataById/:id` | Fetches records by ID | None |
| `PUT` | `/updateData/:id` | Updates the `name` for a record | `{ "name": "Updated Name" }` |
| `DELETE` | `/deleteData/:id` | Deletes a record by ID | None |

## Application Flow

```mermaid
flowchart TD
    A[Client or API Tool] --> B[Express Server]
    B --> C{Requested Route}
    C --> D[Insert Data]
    C --> E[Fetch All Data]
    C --> F[Fetch Data By ID]
    C --> G[Update Data]
    C --> H[Delete Data]
    D --> I[PostgreSQL demotable]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J[Response Sent To Client]
```

## What `code.js` Achieves

`code.js` creates an Express server and connects to PostgreSQL using the `pg` package.

It performs CRUD operations by writing SQL queries directly:

| Operation | SQL Used In `code.js` |
| --- | --- |
| Insert | `INSERT INTO demotable (name,id) VALUES ($1, $2)` |
| Fetch all | `SELECT * FROM demotable` |
| Fetch by ID | `SELECT * FROM demotable WHERE id = $1` |
| Update | `UPDATE demotable SET name = $1 WHERE id = $2` |
| Delete | `DELETE FROM demotable WHERE id = $1` |

The raw `pg` version gives direct control over SQL. Every database action is manually written as a query string and executed using `conn.query()`.

## What `ormcode.js` Achieves

`ormcode.js` creates the same Express server and performs the same CRUD operations, but uses Sequelize ORM instead of writing SQL directly.

It defines a Sequelize model named `Demo` and maps it to the existing PostgreSQL table `demotable`.

```js
const Demo = sequelize.define('Demo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});
```

The ORM version uses model methods:

| Operation | Sequelize Method Used In `ormcode.js` |
| --- | --- |
| Insert | `Demo.create()` |
| Fetch all | `Demo.findAll()` |
| Fetch by ID | `Demo.findAll({ where: { id } })` |
| Update | `Demo.update()` |
| Delete | `Demo.destroy()` |

## Non-ORM vs ORM Flow

```mermaid
flowchart LR
    A[code.js] --> B[Manual SQL Query]
    B --> C[pg Driver]
    C --> D[PostgreSQL]

    E[ormcode.js] --> F[Sequelize Model Method]
    F --> G[Sequelize Generates SQL]
    G --> H[pg Driver]
    H --> D
```

## Difference Between ORM And Non-ORM

| Topic | Non-ORM: `code.js` | ORM: `ormcode.js` |
| --- | --- | --- |
| Database access | Uses raw SQL queries | Uses model methods |
| Main package | `pg` | `sequelize` with `pg` |
| Query style | `conn.query('SELECT * FROM demotable')` | `Demo.findAll()` |
| Control | More direct SQL control | More abstraction and structure |
| Code readability | SQL knowledge required in every route | Easier to read as JavaScript methods |
| Table mapping | No model is defined | Model maps JavaScript object to table |
| Best use | When custom SQL and fine control are needed | When building larger apps with models and reusable database logic |

## Why Use ORM

An ORM, or Object Relational Mapper, lets you interact with database tables using JavaScript objects and methods.

For example, instead of writing:

```js
conn.query('SELECT * FROM demotable');
```

you can write:

```js
Demo.findAll();
```

This makes the code easier to organize when the application grows. Models also keep table structure, validation rules, and database operations in one place.

## Why Use Non-ORM

Using raw SQL through `pg` is useful when you want complete control over the exact SQL being executed.

It is often preferred for:

- learning SQL clearly
- writing complex queries
- optimizing database performance manually
- avoiding ORM abstraction when the project is small

## Route To Database Mapping

```mermaid
sequenceDiagram
    participant Client
    participant Express
    participant DatabaseLayer
    participant PostgreSQL

    Client->>Express: Send HTTP request
    Express->>DatabaseLayer: Run route handler
    DatabaseLayer->>PostgreSQL: Insert, select, update, or delete
    PostgreSQL-->>DatabaseLayer: Return result
    DatabaseLayer-->>Express: Prepare response
    Express-->>Client: Send JSON or message
```

## How To Run

Install dependencies:

```bash
npm install
```

Run the non-ORM version:

```bash
node code.js
```

Run the ORM version:

```bash
node ormcode.js
```

Both files use port `9000`, so run only one file at a time.

Example status check:

```bash
curl http://localhost:9000/status
```

## Summary

`code.js` and `ormcode.js` achieve the same result: they expose REST API endpoints for creating, reading, updating, and deleting records from PostgreSQL.

The main difference is how they talk to the database. `code.js` sends SQL queries directly through `pg`, while `ormcode.js` uses Sequelize models and methods to generate and execute SQL behind the scenes.
