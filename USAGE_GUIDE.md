# Usage Guide -> Federated Apps

When building your federated application off of this template, you only need to focus on domain and business logic. The `ssoAuthMiddleware` and `sso.service.js` will handle all authentication concerns behind the scenes.

## Protecting a Route

To protect a new business endpoint, simply import and apply the `ssoAuthMiddleware` on your route.

```javascript
const express = require("express");
const ssoAuthMiddleware = require("../middlewares/ssoAuth.middleware");

const router = express.Router();

router.get("/my-protected-data", ssoAuthMiddleware, async (req, res) => {
  // If we reach here, the session is fully validated and active.
  // The user and tenant details are injected into `req`.
  
  const currentUser = req.user;
  const currentTenant = req.tenant;

  res.json({
    message: `Hello ${currentUser.firstName}! You are a ${currentTenant.role} in ${currentTenant.name}`,
  });
});

module.exports = router;
```

## Adding new Application Permissions (Resources)
The `ssoSyncGuardMiddleware` protects your application's capability list from unauthorized access. To update what your application exposes to the central Empire Portal, edit `src/routes/ssoSync.routes.js`:

```javascript
const APP_RESOURCES = [
  { resource: "orders", action: "read", description: "View orders list" },
  { resource: "orders", action: "create", description: "Create new orders" },
  // Add your new business actions here!
];
```

The portal will periodically call `/api/sso/resources` and parse these automatically into the SuperAdmin Management UI.
