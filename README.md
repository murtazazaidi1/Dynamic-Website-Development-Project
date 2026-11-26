# Online Questionnaire Tool

This project was developed for the Dynamic Website Development course at LAB University of Applied Sciences.

## How to Run the Project

### 1. Install Dependencies

Open the project folder in VS Code and run:

```bash
npm install
```

### 2. Set Up the Database

1. Start MySQL using XAMPP.
2. Open phpMyAdmin at http://localhost/phpmyadmin.
3. Create a database.
4. Import the teacher-provided `databasestruct.txt` SQL schema.
5. Import `backend/database/questionnaire.sql`.

### 3. Configure Database Credentials

Create a file named `credentials.php` in the project root, outside the `backend` folder.

Add the following code and update the values according to your MySQL setup:

```php
<?php

return [
    'host' => 'localhost',
    'dbname' => 'YOUR_DATABASE_NAME',
    'username' => 'YOUR_DB_USERNAME',
    'password' => 'YOUR_DB_PASSWORD'
];
```

This file is ignored by Git and must remain outside `htdocs` during deployment.

### 4. Start the PHP Backend

```bash
php -S localhost:8000 -t backend
```

Test the API at:

http://localhost:8000/api/questionnaire.php?id=1001

### 5. Start the React Frontend

Open another terminal and run:

```bash
npm run dev
```

Open the application at:

http://localhost:5173/

Both the PHP server and MySQL must be running.

### 6. Build the Project (Optional)

```bash
npm run build
```

## Sample Questionnaire

The project includes a LAB UAS Student Feedback Questionnaire with ID `1001`.

The questionnaire data is retrieved from MySQL through the PHP API.

---

**Course:** Dynamic Website Development  
**University:** LAB University of Applied Sciences  
**Phase:** 3