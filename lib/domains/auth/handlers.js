"use strict";
// Auth Domain — Cloud Function Handlers
// ──────────────────────────────────────
// Admin-only functions for managing user roles.
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authApi = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const cors_1 = __importDefault(require("cors"));
const corsHandler = (0, cors_1.default)({ origin: true });
/**
 * Set custom claims (role) for a user.
 * Only callable by admins.
 */
exports.authApi = functions.https.onRequest((req, res) => {
    corsHandler(req, res, async () => {
        try {
            if (req.method !== "POST") {
                res.status(405).json({ error: "Method not allowed" });
                return;
            }
            // Verify the caller is an admin
            const authHeader = req.headers.authorization;
            if (!authHeader?.startsWith("Bearer ")) {
                res.status(401).json({ error: "Unauthorized" });
                return;
            }
            const token = authHeader.split("Bearer ")[1];
            const decoded = await admin.auth().verifyIdToken(token);
            if (decoded.role !== "admin") {
                res.status(403).json({ error: "Admin access required" });
                return;
            }
            const { uid, role } = req.body;
            if (!uid || !role) {
                res.status(400).json({ error: "uid and role are required" });
                return;
            }
            const validRoles = ["admin", "staff", "student", "public"];
            if (!validRoles.includes(role)) {
                res.status(400).json({ error: `Invalid role. Must be one of: ${validRoles.join(", ")}` });
                return;
            }
            await admin.auth().setCustomUserClaims(uid, { role });
            res.json({ success: true, message: `Role "${role}" set for user ${uid}` });
        }
        catch (error) {
            console.error("Auth API error:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    });
});
//# sourceMappingURL=handlers.js.map