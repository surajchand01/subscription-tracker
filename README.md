# Subscription Tracker Backend

A backend service for tracking user subscriptions and sending automated reminder emails before renewal dates. Built with Node.js and designed to be secure, scalable, and interview-ready.

---

##  Features

* User authentication (signup, login, logout)
* JWT-based authentication with server-side token invalidation (blacklist)
* Create, update, delete, and view subscriptions
* Automated renewal reminder emails sent **7, 5, 3, and 1 day(s)** before renewal
* Workflow-based background jobs for reminders
* Rate limiting, bot detection, and protection against common web attacks
* MongoDB Atlas for cloud-hosted persistence

---

##  Tech Stack

* **Node.js** – Runtime
* **Express.js** – Web framework
* **MongoDB Atlas** – Cloud database
* **Mongoose** – ODM for MongoDB
* **JWT (JSON Web Tokens)** – Authentication
* **Arcjet** – Rate limiting, bot detection, and security protection
* **Upstash Workflow** – Background workflows for scheduled reminders
* **Nodemailer** – Sending reminder emails

---

##  Project Structure


subscription-tracker-backend/
├── config/              # Environment & service configurations
│   ├── arcjet.js
│   ├── env.js
│   ├── nodemailer.js
│   └── upstash.js
├── controllers/         # Route controllers
│   ├── auth.controller.js
│   ├── subscription.controller.js
│   ├── user.controller.js
│   └── workflow.controller.js
├── database/
│   └── db.js            # MongoDB connection
├── middlewares/         # Custom middlewares
│   ├── auth.middleware.js
│   ├── arcjet.middleware.js
│   └── error.middleware.js
├── models/              # Mongoose models
│   ├── user.model.js
│   ├── subscription.model.js
│   └── blacklistedToken.model.js
├── routes/              # Express routes
│   ├── auth.routes.js
│   ├── subscription.routes.js
│   ├── user.routes.js
│   └── workflow.routes.js
├── utils/               # Utilities (email, helpers)
│   └── send-email.js
├── app.js               # App entry point
├── package.json
└── README.md


## Authentication Flow

* Users authenticate using **JWT access tokens**.
* Tokens are sent via the `Authorization: Bearer <token>` header.
* On logout, tokens are **blacklisted server-side**, immediately revoking access.
* A TTL index automatically cleans up expired blacklisted tokens.

---

##  Subscription Reminder Workflow

1. User creates a subscription with a renewal date.
2. A workflow is triggered using **Upstash Workflow**.
3. The system schedules reminder checks for:

   * 7 days before renewal
   * 5 days before renewal
   * 3 days before renewal
   * 1 day before renewal
4. **Nodemailer** sends reminder emails if the subscription is still active.

---

## Security

* **Arcjet** is used for:

  * Rate limiting
  * Bot detection
  * Protection against common web attacks
* Secure password hashing using bcrypt
* Centralized error handling

---

## Environment Variables

Create a `.env.development.local` (or production equivalent) file:

#PORT
PORT=5000
SERVER_URL="http://localhost:5000"

#ENVIRONMENT
NODE_ENV="development"

#database
MONGODB_URI="mongodburi"

#JWT AUTH
JWT_SECRET="secret"
JWT_EXPIRES_IN='2h'

#ARCJET
ARCJET_KEY="ajkey"
ARCJET_ENV='development'

#QSTASH

QSTASH_URL="http://127.0.0.1:8080"
QSTASH_TOKEN="qstashtoken"


#NODEMAILER
EMAIL_PASSWORD="emailpassword"

##  Running the Project

```bash
npm install
npm run dev
```

The server will start on:

http://localhost:5000


##  Notes

* This project uses **stateless JWT authentication** enhanced with a **token blacklist** for proper logout handling.
* Reminder scheduling is handled asynchronously using workflows, not cron jobs.
* Designed as a backend-focused project suitable for internships and junior backend roles.

---

##  Author

Suraj


