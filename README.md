# Express.js TypeScript Backend

A production-ready Express.js backend application built with TypeScript, featuring MySQL database integration, comprehensive error handling, logging, and security best practices.

## Features

- ✅ **TypeScript** - Full type safety and modern JavaScript features
- ✅ **Express.js** - Fast, unopinionated web framework
- ✅ **MySQL** - Database integration using mysql2 with connection pooling
- ✅ **Environment Variables** - Secure configuration management with dotenv
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **Logging** - Request logging with Morgan and custom logger utilities
- ✅ **Security** - Helmet.js, CORS, rate limiting, and input validation
- ✅ **Production Ready** - Compression, graceful shutdown, and best practices

## Project Structure

```
Project/
├── src/
│   ├── config/
│   │   └── database.ts          # MySQL connection pool configuration
│   ├── controllers/
│   │   └── exampleController.ts # Request handlers
│   ├── middlewares/
│   │   ├── errorHandler.ts      # Error handling middleware
│   │   ├── logger.ts            # Logging middleware and utilities
│   │   └── index.ts             # Middleware exports
│   ├── routes/
│   │   ├── exampleRoutes.ts     # Route definitions
│   │   └── index.ts             # Route aggregator
│   ├── services/
│   │   └── exampleService.ts    # Business logic layer
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   └── server.ts                # Express app entry point
├── .gitignore                   # Git ignore rules
├── .env.example                 # Environment variables template
├── nodemon.json                 # Nodemon configuration
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- MySQL >= 5.7 or MySQL 8.0

## Installation

1. **Clone the repository** (or use this project)

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials and configuration.

4. **Create the database**
   ```sql
   CREATE DATABASE your_database_name;
   ```

5. **Run database migrations** (create tables)
   ```sql
   -- See database/schema.sql for example table structure
   ```

## Development

**Start development server with hot reload:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```

**Start production server:**
```bash
npm start
```

**Type checking:**
```bash
npm run type-check
```

**Linting:**
```bash
npm run lint
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database_name
DB_CONNECTION_LIMIT=10

JWT_SECRET=your_jwt_secret_key_here
API_KEY=your_api_key_here

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## API Endpoints

### Health Check
- `GET /health` - Server health check

### Example Routes
- `GET /api/examples` - Get all examples
- `GET /api/examples/:id` - Get example by ID
- `POST /api/examples` - Create a new example
- `PUT /api/examples/:id` - Update an example
- `DELETE /api/examples/:id` - Delete an example

## Database Schema Example

```sql
CREATE TABLE IF NOT EXISTS examples (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Architecture

### MVC Pattern
- **Models**: Database schema and types (in `types/`)
- **Views**: JSON API responses
- **Controllers**: Handle HTTP requests/responses (`controllers/`)
- **Services**: Business logic layer (`services/`)

### Middleware Stack
1. Helmet - Security headers
2. CORS - Cross-origin resource sharing
3. Compression - Response compression
4. Rate Limiting - API rate limiting
5. Body Parser - JSON/URL-encoded parsing
6. Logger - Request logging
7. Routes - Application routes
8. 404 Handler - Not found handler
9. Error Handler - Global error handler

## Security Features

- **Helmet.js** - Sets various HTTP headers for security
- **CORS** - Configurable cross-origin resource sharing
- **Rate Limiting** - Prevents API abuse
- **Input Validation** - Request validation in controllers
- **Environment Variables** - Sensitive data protection
- **SQL Injection Protection** - Parameterized queries

## Error Handling

The application uses a centralized error handling system:

- Custom error types with status codes
- Operational vs programming errors
- Detailed error messages in development
- Sanitized error messages in production
- Proper HTTP status codes

## Logging

- **Morgan** - HTTP request logging
- **Custom Logger** - Info, error, and warning utilities
- **Development** - Detailed logs with colors
- **Production** - Error-only logs

## Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set production environment variables**
   ```bash
   NODE_ENV=production
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Use a process manager** (recommended)
   - PM2: `pm2 start dist/server.js`
   - Docker: Create a Dockerfile
   - Systemd: Create a service file

## Best Practices Implemented

- ✅ TypeScript strict mode
- ✅ Environment-based configuration
- ✅ Connection pooling for database
- ✅ Async/await error handling
- ✅ Graceful shutdown
- ✅ Process error handlers
- ✅ Security headers
- ✅ Rate limiting
- ✅ Input validation
- ✅ Consistent API responses
- ✅ Code organization (MVC pattern)

## License

ISC

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

