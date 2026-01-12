import { users } from "../models/users.js";

export const getAllUsers = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ success: true, data: users }));
};

export const getUserById = (req, res, id) => {
  const user = users.find((u) => u.id === id);

  if (user) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: true, data: user }));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, message: "User not found" }));
  }
};

export const getStatus = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      success: true,
      message: "API is running",
      timestamp: new Date().toISOString(),
    })
  );
};

export const getHome = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ name: "Mamun" }));
};
