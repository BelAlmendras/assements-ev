// get.js
/**
 * GET: Leer todos los usuarios desde el servidor JSON
 */
const API_URL = "http://localhost:3000/users";

async function getUsers() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log("👥 Users list:");
    console.table(data);
  } catch (error) {
    console.error("❌ Error fetching users:", error.message);
  }
}

getUsers();
