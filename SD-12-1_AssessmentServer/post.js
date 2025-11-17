// post.js
/**
 * POST: Agregar un nuevo usuario al servidor JSON
 */
const API_URL = "http://localhost:3000/users";

async function addUser(first_name, last_name, email) {
  try {
    const newUser = { first_name, last_name, email };
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });
    const data = await res.json();
    console.log("✅ New user added:");
    console.table(data);
  } catch (error) {
    console.error("❌ Error adding user:", error.message);
  }
}


// 👇 ejemplo
addUser("Hackerman", "Prime", "hackerman@ai.com");
