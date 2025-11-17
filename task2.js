// Task 2: listUsers()
const API_URL = "http://localhost:3000/users"
async function listUsers() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log("👥 Users list:");
    console.table(data);
  } catch (error) {
    console.error("❌ Error fetching users:", error.message);
  }
}

listUsers();
