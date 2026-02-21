const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { FRONTEND_URL, APP_ID } = require("./config/env");

// Routers
const ssoAuthRoutes = require("./routes/ssoAuth.routes");
const ssoSyncRoutes = require("./routes/ssoSync.routes");

const app = express();

app.use(
    cors({
        origin: FRONTEND_URL,
        credentials: true,
    })
);
app.use(express.json());
app.use(cookieParser());

// SSO Core Routes Mount
app.use("/api/auth", ssoAuthRoutes);
app.use("/api/sso", ssoSyncRoutes);

// Custom Business logic routes go here...

/**
 * Health check
 */
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        app: APP_ID,
        timestamp: new Date().toISOString(),
    });
});

module.exports = app;
