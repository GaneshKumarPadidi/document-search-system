# Document Search System

## 1. Project Overview

The Document Search System is a web-based application that allows users to search for documents using keywords or natural-language questions.

The application retrieves relevant documents from a MongoDB database and displays their document name, category, description, and relevance score.

It provides a simple React interface connected to a Node.js and Express backend.

## 2. Features

- Add and store project-related documents.
- Store document details such as name, category, description, and content.
- Search documents using keywords.
- Search documents using natural-language questions.
- Display relevant search results with document details.
- Show relevance scores for search results.
- Store documents in MongoDB.

## 3. Technologies Used

**Frontend**

- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**

- Node.js
- Express.js

**Database**

- MongoDB
- Mongoose

**Development Tools**

- Visual Studio Code
- MongoDB Compass
- Postman
- Git & GitHub

## 4. Project Structure
```text
document_search/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── document.js
│   ├── .env.example
│   ├── app.js
│   ├── seed.js
│   ├── package.json
│   └── package-lock.json
│
├── .postman/
│   └── resources.yaml
│
├── .gitignore
└── README.md
```

## 5. Database Structure

**Database Name:** `document_search`

**Collection Name:** `documents`

Each document contains the following fields:

document_name : Name of the document       
category      : Document category          
description   : Short document description 
content       : Complete document content  
createdAt     : Document creation date     
updatedAt     : Last updated date          

Mongoose timestamps automatically maintain the creation and update dates.

## 6. Sample Documents

The application contains 8 sample documents across different categories:

1. Indian Cinema Guide – Movies
2. Reading and Books Collection – Books
3. Indian Food and Cuisine – Food
4. Smartphone Buying Guide – Mobiles
5. Fashion and Clothing Guide – Clothes
6. Motorcycle Information Guide – Bikes
7. Hyderabad City Guide – Hyderabad
8. Healthcare and Medical Services Guide – Medicals

### Loading Sample Data

To insert the sample documents into MongoDB, open a terminal in the project folder and run:

```bash
cd server
node seed.js
```

This command clears the existing documents in the collection and inserts the 8 sample documents.

**Note:** Running this command again will delete existing documents before inserting the sample data.


## 7. API Endpoints

### 1. Add Document

**Method:** POST

**Endpoint:**

```text
/api/documents
```

**Request Body:**

```json
{
  "document_name": "Biscuit Information Guide",
  "category": "Food",
  "description": "Information about biscuits and their types",
  "content": "Biscuits are baked snacks made from flour, sugar and other ingredients."
}
```

Adds a new document to the MongoDB database.

### 2. Get All Documents

**Method:** GET

**Endpoint:**

```text
/api/documents
```

Retrieves all documents stored in the database.

### 3. Keyword Search

**Method:** GET

**Endpoint:**

```text
/api/documents/search?q=database
```

Searches documents using a keyword.

The search checks the document name, category, description, and content using case-insensitive regular expressions.

It returns matching documents with their relevance scores.

### 4. Natural Language Query

**Method:** POST

**Endpoint:**

```text
/api/documents/query
```

**Request Body:**

```json
{
  "query": "Where can I find information about Hyderabad?"
}
```

The API processes the question by:

- Converting the question into lowercase.
- Removing punctuation.
- Splitting the question into individual words.
- Removing common stop words.
- Searching the remaining keywords across document fields.
- Calculating relevance scores.
- Sorting matching documents by relevance.

## 8. Search Approach

The application uses keyword-based retrieval.

**Keyword Search:**

The system searches for the entered keyword across document names, categories, descriptions, and content using MongoDB regular expressions.

**Natural Language Search:**

The system extracts meaningful keywords from the user's question by removing common words and punctuation. It then searches the database using the extracted keywords.

**Relevance Scoring:**

The system calculates a relevance score based on the number of matching keywords. Documents with higher scores are considered more relevant.

The frontend combines results from both search APIs, removes duplicate documents, and displays the results with indexes.

## 9. How to Run the Project

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Community Server
- MongoDB Compass
- Visual Studio Code

### Step 1: Start MongoDB

Ensure your local MongoDB server is running.

The application connects to:

```text
mongodb://127.0.0.1:27017/document_search
```

### Step 2: Start the Backend

Open a terminal and navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npx nodemon app.js
```

The backend runs at:

```text
http://localhost:5000
```

### Step 3: Start the Frontend

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

### Step 4: Use the Application

Open `http://localhost:5173` in your browser.

Enter a keyword or ask a question in the search box and click the Search button.

The application displays matching documents with their categories, descriptions, relevance scores, and indexes.

## 10. Assumptions and Limitations

- The application uses sample documents for demonstration.
- Search is based on keyword matching rather than AI-based semantic understanding.
- Common stop words are removed during natural-language query processing.
- Relevance scores are based on keyword matches.
- The application runs locally and does not include user authentication.

## 11. Future Improvements

- Improve search accuracy using advanced search techniques.
- Add semantic search using AI embeddings.
- Add user authentication.
- Improve the user interface.

## 12. Conclusion

The Document Search System provides a simple way to retrieve relevant documents using keyword searches and natural-language questions.
