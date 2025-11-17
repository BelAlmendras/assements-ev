// Task 4: delUser(number)
const API_URL = "http://localhost:3000/users";

async function deleteUser(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (res.ok) {
      console.log(`🗑️ User ${id} deleted successfully`);
    } else {
      console.log(`⚠️ User ${id} not found`);
    }
  } catch (error) {
    console.error("❌ Error deleting user:", error.message);
  }
}

deleteUser(7);

