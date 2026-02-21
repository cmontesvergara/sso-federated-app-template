const express = require("express");
const ssoSyncGuardMiddleware = require("../middlewares/ssoSyncGuard.middleware");
const { APP_ID } = require("../config/env");

const router = express.Router();

// Define App Resources (Permissions)
// TODO: Replace with your actual application resources
const APP_RESOURCES = [
    { resource: "orders", action: "read", description: "View orders list" },
    { resource: "orders", action: "create", description: "Create new orders" },
    { resource: "orders", action: "update", description: "Edit orders" },
    { resource: "orders", action: "delete", description: "Delete orders" },
];

/**
 * GET /api/sso/resources
 * Expose resources for SSO synchronization (Pull Model)
 */
router.get("/resources", ssoSyncGuardMiddleware, async (req, res) => {
    try {
        res.json({
            success: true,
            resources: APP_RESOURCES,
            meta: {
                appId: APP_ID,
                count: APP_RESOURCES.length,
                timestamp: new Date().toISOString(),
            },
        });
    } catch (error) {
        console.error("❌ Error in sync endpoint:", error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
