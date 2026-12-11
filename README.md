# Finora.

A modern financial management platform designed to simplify business accounting and personal finance through an organized, intuitive, and accessible experience.

## About the Project

**Finora** is an evolving financial management platform that aims to bring essential accounting operations and personal financial planning together in one place.

The project builds upon the foundation of **SmartAccounting**, an existing JavaFX-based desktop accounting application developed using Java and MySQL. Finora expands this foundation toward a web-based platform, with the goal of providing a shared and consistent accounting experience across desktop and web environments.

The platform is being developed with a focus on accuracy, data organization, usability, and secure business workspaces.

## Planned Features

### Business Accounting
- **Chart of Accounts** – Organizes accounts by classification and normal balance.
- **Transaction Management** – Records and validates financial transactions using double-entry accounting.
- **General Journal** – Maintains chronological records of journal entries.
- **General Ledger** – Organizes transactions by account and tracks running balances.
- **Trial Balance** – Summarizes account balances and checks debit-credit equality.
- **Adjusting Entries** – Records adjustments separately while preserving original transactions.
- **Adjusted Trial Balance** – Presents account balances after adjustments.
- **Income Statement** – Summarizes revenues, expenses, and net income or loss.

### Personal Finance
- **Income and Expense Tracking** – Records personal financial activity.
- **Budget Management** – Helps organize spending across categories.
- **Savings Goals** – Tracks progress toward personal financial goals.
- **Financial Overview** – Provides a summary of personal finances.

### Platform Features
- User registration and authentication
- Multiple business workspaces
- Business membership and team access
- Search and transaction management
- Financial reports and data exports

## Technology Stack

### Web Application
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Supabase Authentication
- Supabase PostgreSQL

### Original Desktop Application
- Java 21
- JavaFX 21
- MySQL
- JDBC
- MySQL Connector/J
- CSS

## Project Structure

```text
SmartAccounting/
├── apps/
│   └── web/
│       └── src/
│           ├── app/
│           │   ├── auth/
│           │   ├── dashboard/
│           │   ├── login/
│           │   └── signup/
│           └── lib/
│               └── supabase/
├── supabase/
│   ├── config.jsonc
│   └── .gitignore
├── src/
│   └── com/
│       └── smartaccounting/
│           ├── dao/
│           ├── db/
│           ├── model/
│           ├── service/
│           └── ui/
├── resources/
│   └── styles/
└── lib/
    └── mysql-connector-j-9.7.0.jar
```

## Getting Started

### Prerequisites

For the web application:
- Node.js
- npm
- A Supabase project

For the original desktop application:
- JDK 21
- JavaFX 21
- MySQL Server
- MySQL Connector/J

### Running the Web Application

1. Clone the repository:

   ```bash
   git clone git@github.com:merryjes/Finora..git
   ```

2. Navigate to the web application:

   ```bash
   cd Finora./apps/web
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your environment variables in `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

### Running the Original Desktop Application

The original SmartAccounting desktop application uses Java 21, JavaFX 21, and MySQL.

Its main application class is:

```text
com.smartaccounting.ui.SmartAccountingApp
```

Database connection settings are located in:

```text
src/com/smartaccounting/db/DatabaseConnection.java
```

Configure the local MySQL database before launching the application.

## Development Status

Finora is actively under development.

The current web foundation includes the initial homepage, authentication pages, Supabase client configuration, and dashboard foundation. Business accounting modules, personal finance functionality, database-backed transactions, and reporting features are still being developed.

The original SmartAccounting JavaFX application remains part of the project's development history and is preserved separately from the evolving web platform.

## Project Purpose

Finora is being developed to bring together software development and accounting principles in a practical financial management platform. Its goal is to make accounting workflows more organized, understandable, and accessible while supporting personal financial awareness.

---

**Finora.**  
*Clarity in every number.*
