// delete.js
/**
 * DELETE: Eliminar un usuario por ID del servidor JSON
 */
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

// 👇 ejemplo
deleteUser(6);
