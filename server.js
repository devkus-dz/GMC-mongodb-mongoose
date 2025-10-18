// -----------------------------
// Import dependencies
// -----------------------------
require("dotenv").config({ path: './config/.env' });
const mongoose = require("mongoose");

// -----------------------------
// Connect to MongoDB Atlas
// -----------------------------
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

// -----------------------------
// Importing Person Model
// -----------------------------
const Person = require('./models/Person');

// -----------------------------
// Create and Save a Record
// -----------------------------
async function createAndSavePerson() {
  try {
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["Pizza", "Burger"],
    });
    const data = await person.save();
    console.log("✅ Person saved:", data);
  } catch (error) {
    console.error("❌ Error saving person:", error);
  }
}

// -----------------------------
// Create Many People
// -----------------------------
async function createManyPeople() {
  const arrayOfPeople = [
    { name: "Mary", age: 20, favoriteFoods: ["Salad", "Pasta"] },
    { name: "Alex", age: 30, favoriteFoods: ["Burritos", "Tacos"] },
    { name: "Sam", age: 22, favoriteFoods: ["Pizza"] },
  ];

  try {
    const data = await Person.create(arrayOfPeople);
    console.log("✅ Multiple people created:", data);
  } catch (error) {
    console.error("❌ Error creating people:", error);
  }
}

// -----------------------------
// Find by Name
// -----------------------------
async function findPeopleByName(personName) {
  try {
    const data = await Person.find({ name: personName });
    console.log(`✅ Found people with name ${personName}:`, data);
  } catch (error) {
    console.error("❌ Error finding by name:", error);
  }
}

// -----------------------------
// Find One by Favorite Food
// -----------------------------
async function findOneByFood(food) {
  try {
    const data = await Person.findOne({ favoriteFoods: food });
    console.log(`✅ Found one person who likes ${food}:`, data);
  } catch (error) {
    console.error("❌ Error finding by food:", error);
  }
}

// -----------------------------
// Find by ID
// -----------------------------
async function findPersonById(personId) {
  try {
    const data = await Person.findById(personId);
    console.log("✅ Found by ID:", data);
  } catch (error) {
    console.error("❌ Error finding by ID:", error);
  }
}

// -----------------------------
// Classic Update (Find, Edit, Save)
// -----------------------------
async function findEditThenSave(personId) {
  try {
    const person = await Person.findById(personId);
    if (!person) return console.log("❌ Person not found");

    person.favoriteFoods.push("hamburger");
    const updated = await person.save();
    console.log("✅ Updated favorite foods:", updated);
  } catch (error) {
    console.error("❌ Error updating person:", error);
  }
}

// -----------------------------
// Update Using findOneAndUpdate
// -----------------------------
async function findAndUpdate(personName) {
  try {
    const updatedDoc = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true } // return updated document
    );
    console.log("✅ Updated person:", updatedDoc);
  } catch (error) {
    console.error("❌ Error updating person:", error);
  }
}

// -----------------------------
// Delete One by ID
// -----------------------------
async function removeById(personId) {
  try {
    const removedDoc = await Person.findByIdAndDelete(personId);
    console.log("✅ Deleted person:", removedDoc);
  } catch (error) {
    console.error("❌ Error deleting person:", error);
  }
}

// -----------------------------
// Delete Many (all Marys)
// -----------------------------
async function removeManyPeople() {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("✅ Deleted all Marys:", result);
  } catch (error) {
    console.error("❌ Error deleting people:", error);
  }
}

// -----------------------------
// Chain Search Query Helpers
// -----------------------------
async function queryChain() {
  try {
    const data = await Person.find({ favoriteFoods: "Burritos" })
      .sort("name")
      .limit(2)
      .select("-age");
    console.log("✅ Chained query result:", data);
  } catch (error) {
    console.error("❌ Error in query chain:", error);
  }
}

// -----------------------------
// Example: Run one function at a time
// -----------------------------
// Uncomment one line at a time to test:

// createAndSavePerson();
// createManyPeople();
// findPeopleByName("Mary");
// findOneByFood("Pizza");
// findPersonById("YOUR_PERSON_ID_HERE");
// findEditThenSave("YOUR_PERSON_ID_HERE");
// findAndUpdate("Alex");
// removeById("YOUR_PERSON_ID_HERE");
// removeManyPeople();
// queryChain();

