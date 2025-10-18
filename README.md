# 🧩 MongoDB & Mongoose CRUD Project

This project demonstrates how to connect a Node.js application to MongoDB Atlas using **Mongoose** and perform CRUD operations (Create, Read, Update, Delete) on a `Person` collection.

---

## 📦 Project Setup

### 1. Initialize Node.js Project

```bash
npm init -y
```

### 2. Install Required Packages

```bash
npm install mongoose dotenv nodemon
```

### 3. Run the server

```bash
npx nodemon server.js
```

## ⚙️ Environment Configuration

Create a .env file inside a config/ folder, inside .env, store your MongoDB connection string.

```javascript
MONGO_URI = "your-mongodb-atlas-connection-string";
```

⚠️ Make sure there are no spaces around = and that the URI is inside quotes.

## 🚀 Connect to MongoDB

In server.js, import Mongoose and connect to the database:

```javascript
require("dotenv").config({ path: "./config/.env" });
const mongoose = require("mongoose");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB Atlas");
  } catch (error) {
    console.error("❌ Connection failed:", error);
  }
})();
```

## 🧱 Create a Mongoose Schema & Model

Create a file models/Person.js:

```javascript
const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

module.exports = mongoose.model("Person", personSchema);
```

## CRUD Operations

### 1. Create and Save a Record

📸 Screenshot 1: Person successfully created.\
![](./screenshots/1.JPG)

### 2. Create Many Records

📸 Screenshot 2: Multiple people inserted into database.\
![](./screenshots/2.JPG)

### 3. Find All People by Name

📸 Screenshot 3: All documents with the name “Alice”.\
![](./screenshots/3.JPG)

### 4. Find One by Favorite Food

📸 Screenshot 4: Person with “Pizza” in favoriteFoods.\
![](./screenshots/4.JPG)

### 5. Find by ID

📸 Screenshot 5: Document found by ID.\
![](./screenshots/5.JPG)

### 6. Update by Finding → Editing → Saving

📸 Screenshot 6: Hamburger added to favoriteFoods.\
![](./screenshots/6.JPG)

### 7. Find One and Update (Using findOneAndUpdate)

📸 Screenshot 7: Alex’s age updated to 20.\
![](./screenshots/7.JPG)

### 8. Delete One by ID

📸 Screenshot 8: Person deleted successfully.\
![](./screenshots/8.JPG)

### 9. Delete Many by Condition

📸 Screenshot 9: All documents named Mary removed.\
![](./screenshots/9.JPG)

### 10. Chain Query Helpers

📸 Screenshot 10: Results sorted, limited, and filtered correctly.\
![](./screenshots/10.JPG)
