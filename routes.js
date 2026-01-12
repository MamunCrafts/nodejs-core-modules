import url from "url";
import {
  getAllUsers,
  getUserById,
  getStatus,
  getHome,
} from "./controllers/userController.js";

export const handleRoutes = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");

  // Route handling
  if (path === "/" && method === "GET") {
    getHome(req, res);
  } else if (path === "/api/users" && method === "GET") {
    getAllUsers(req, res);
  } else if (path.match(/\/api\/users\/\d+/) && method === "GET") {
    const id = parseInt(path.split("/")[3]);
    getUserById(req, res, id);
  } else if (path === "/api/status" && method === "GET") {
    getStatus(req, res);
  } else {
    // 404 - Route not found
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        success: false,
        message: "Route not found",
      })
    );
  }
};
