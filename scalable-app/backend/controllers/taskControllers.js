import { pool } from "../config/db.js";

export const createTask = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;
  const result = await pool.query(
    "INSERT INTO tasks (user_id, title, description) VALUES ($1,$2,$3) RETURNING *",
    [userId, title, description]
  );
  res.json(result.rows[0]);
};

export const getTasks = async (req, res) => {
  const userId = req.user.id;
  const result = await pool.query("SELECT * FROM tasks WHERE user_id=$1 ORDER BY id DESC", [userId]);
  res.json(result.rows);
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  await pool.query("UPDATE tasks SET title=$1, description=$2 WHERE id=$3", [title, description, id]);
  res.json({ message: "Updated" });
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM tasks WHERE id=$1", [id]);
  res.json({ message: "Deleted" });
};
