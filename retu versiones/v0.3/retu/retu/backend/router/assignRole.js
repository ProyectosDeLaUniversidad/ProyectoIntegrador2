const express = require("express");
const { ManagementClient } = require("auth0");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

const managementClient = new ManagementClient({
  domain: process.env.AUTH0_DOMAIN,
  clientId: process.env.AUTH0_CLIENT_ID,
  clientSecret: process.env.AUTH0_CLIENT_SECRET,
  scope: "read:users update:users",
});

router.post("/assign-role", authMiddleware, async (req, res) => {
  const { role } = req.body;

  try {
    const user = req.auth;

    await managementClient.assignRoles({
      roles: [role],
      user_id: user.sub,
    });

    res.status(200).send("Rol asignado correctamente");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al asignar el rol");
  }
});

module.exports = router;
