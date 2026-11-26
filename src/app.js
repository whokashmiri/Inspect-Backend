import express from "express";
import { fileURLToPath } from "node:url";
import authRoutes from "./presentation/routes/auth.routes.js";
import projectRoutes from "./presentation/routes/project.routes.js";
import folderAssetRoutes from "./presentation/routes/folder.routes.js";
import { errorHandler } from "./presentation/middleware/error.middleware.js";
import mediaRoutes from "./presentation/routes/media.routes.js";
import transactionRoutes from "./presentation/routes/transaction.routes.js";
import assetCategoryRoutes from "./presentation/routes/assetCategory.routes.js";



const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "inspect-backend" });
});

// Public (no auth) privacy policy page – used for app store listings.
const privacyPolicyPath = fileURLToPath(
  new URL("./presentation/public/privacy-policy.html", import.meta.url)
);
app.get(["/privacy-policy", "/privacy"], (_req, res) => {
  res.sendFile(privacyPolicyPath);
});

// Public (no auth) account deletion request page – required by app stores.
const deleteAccountPath = fileURLToPath(
  new URL("./presentation/public/delete-account.html", import.meta.url)
);
app.get(["/delete-account", "/account-deletion"], (_req, res) => {
  res.sendFile(deleteAccountPath);
});


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/projects", folderAssetRoutes);
app.use("/api/v1/media", mediaRoutes);
app.use("/api/v1/transactions", transactionRoutes);
app.use("/api/v1/asset-categories", assetCategoryRoutes);

app.use(errorHandler);

export default app;
