# Online Questionnaire Tool

A dynamic questionnaire application developed using React, TypeScript, PHP and MySQL for the Dynamic Website Development course at LAB University of Applied Sciences.

## Installation

### 1. Prerequisites

- Node.js and npm
- PHP
- XAMPP (Apache and MySQL)
- Git

### 2. Clone the repository

```bash
git clone https://github.com/murtazazaidi1/Dynamic-Website-Development-Project.git
cd Dynamic-Website-Development-Project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Set up the database

- Start Apache and MySQL in XAMPP.
- Open `http://localhost/phpmyadmin/`.
- Create a database named `dynamic_project`.
- Import the original database schema.
- Import `backend/database/questionnaire.sql`.

### 5. Configure database credentials

Create a file named `credentials.php` in the project root directory with the following content:

```php
<?php

return [
    'host' => 'localhost',
    'dbname' => 'dynamic_project',
    'username' => 'root',
    'password' => ''
];
```

Adjust the credentials according to your local MySQL configuration.

### 6. Start the backend

Run the following command from the project root:

```bash
php -S localhost:8000 -t backend
```

### 7. Start the frontend

Open a separate terminal and run:

```bash
npm run dev
```

Open the application at:

`http://localhost:5173/`

### 8. Production build

```bash
npm run build
```

The production frontend files will be generated in the `dist/` directory.
