"use strict";
// Faculty Domain — Cloud Function Handlers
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
exports.facultyApi = void 0;
const functions = __importStar(require("firebase-functions"));
const cors_1 = __importDefault(require("cors"));
const firestore_1 = require("../../shared/firestore");
const corsHandler = (0, cors_1.default)({ origin: true });
exports.facultyApi = functions.https.onRequest((req, res) => {
    corsHandler(req, res, async () => {
        try {
            if (req.method === "GET") {
                const pathParts = req.path.split("/").filter(Boolean);
                if (pathParts.length === 0) {
                    const faculty = await (0, firestore_1.getDocs)("faculty");
                    res.json({ data: faculty });
                }
                else {
                    const member = await (0, firestore_1.getDoc)("faculty", pathParts[0]);
                    if (!member) {
                        res.status(404).json({ error: "Faculty member not found" });
                        return;
                    }
                    res.json({ data: member });
                }
            }
            else {
                res.status(405).json({ error: "Method not allowed" });
            }
        }
        catch (error) {
            console.error("Faculty API error:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    });
});
//# sourceMappingURL=handlers.js.map