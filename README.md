# 🚀 Node.js Express MongoDB Starter Kit (TypeScript)

A production-ready, scalable, and secure **Node.js Boilerplate** written in **TypeScript**. It follows the **Modular Architecture** and includes essential features like Authentication (preparation), Validation, Error Handling, and Security best practices.

## ✨ Features

- **Modular Architecture:** Organized folder structure (Services, Controllers, Routes, Interfaces).
- **TypeScript:** Fully typed for better developer experience and code reliability.
- **Validation:** Request data validation using **Zod**.
- **Error Handling:** robust **Global Error Handler** and Custom **AppError** class.
- **Security:** Secured with **Helmet**, **CORS**, and **Bcrypt** for password hashing.
- **Linting & Formatting:** Pre-configured **ESLint** and **Prettier** for code consistency.
- **Database:** **Mongoose** for MongoDB object modeling.
- **Utilities:** `catchAsync` for async error handling and `sendResponse` for consistent API responses.

## 🛠 Tech Stack

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) (Mongoose)
- [TypeScript](https://www.typescriptlang.org/)
- [Zod](https://zod.dev/)
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/)

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### 1. Clone the repository

```bash
git clone [https://github.com/ashikuzzamanmoon/node-express-mongo-starter-kit.git](https://github.com/ashikuzzamanmoon/node-express-mongo-starter-kit.git)
cd node-express-mongo-starter-kit
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a .env file in the root directory and add the following variables:

```bash
NODE_ENV=development
PORT=5000
DATABASE_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/your-db-name
BCRYPT_SALT_ROUNDS=12
```

### 4. Run the Project

Development Mode:

```bash
npm run start:dev
```

Production Mode:

```bash
npm run build
npm run start:prod
```

## 📂 Project Structure

Here is the modular folder structure used in this project:

```text
src/
├── app/
│   ├── config/             # Environment config
│   ├── errors/             # Custom Error classes (AppError)
│   ├── middlewares/        # Global Error Handler, Validation Middleware
│   ├── modules/            # Features (User, Auth, etc.)
│   │   └── user/           # User Module
│   │       ├── user.interface.ts
│   │       ├── user.model.ts
│   │       ├── user.validation.ts
│   │       ├── user.controller.ts
│   │       ├── user.service.ts
│   │       └── user.route.ts
│   ├── utils/              # Utilities (catchAsync, sendResponse)
│   └── routes/             # Main router entry
├── app.ts                  # Express App setup
└── server.ts               # Entry point (Server & DB connection)

```

## 📜 Scripts

Run the following commands to work with the project:

| Script                 | Description                                               |
| :--------------------- | :-------------------------------------------------------- |
| `npm run start:dev`    | Runs the app in development mode using `ts-node-dev`.     |
| `npm run build`        | Compiles TypeScript code to JavaScript in `dist/` folder. |
| `npm run start:prod`   | Runs the compiled app from `dist/`.                       |
| `npm run lint`         | Checks for linting errors across the project.             |
| `npm run lint:fix`     | Fixes linting errors automatically.                       |
| `npm run prettier`     | Checks code formatting issues.                            |
| `npm run prettier:fix` | Fixes code formatting automatically.                      |

## 🔒 Error Handling

This boilerplate comes with a robust **Centralized Error Handling** mechanism to ensure smooth debugging and user experience.

- **Zod Validation Errors:** Automatically catches and formats validation errors from Zod schemas.
- **Cast Errors:** Handles invalid MongoDB `ObjectId` errors gracefully.
- **Duplicate Key Errors:** Handles unique constraint violations (e.g., trying to register with an existing email).
- **AppError:** A custom class to throw controlled errors. Example: `throw new AppError(404, 'User not found')`.

## 🤝 Contributing

Contributions are welcome! If you want to contribute to this project, please **fork** the repository and submit a **pull request**.
