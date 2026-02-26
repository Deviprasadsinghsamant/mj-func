"use strict";
// Shared Firestore Utilities
// ──────────────────────────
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
exports.getDoc = getDoc;
exports.getDocs = getDocs;
exports.setDoc = setDoc;
exports.deleteDoc = deleteDoc;
const admin = __importStar(require("firebase-admin"));
exports.db = admin.firestore();
/**
 * Get a typed document from Firestore.
 */
async function getDoc(collection, docId) {
    const snap = await exports.db.collection(collection).doc(docId).get();
    if (!snap.exists)
        return null;
    return { id: snap.id, ...snap.data() };
}
/**
 * Get all documents from a collection with optional filters.
 */
async function getDocs(collection, filters) {
    let query = exports.db.collection(collection);
    if (filters) {
        for (const filter of filters) {
            query = query.where(filter.field, filter.op, filter.value);
        }
    }
    const snap = await query.get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
/**
 * Create or update a document.
 */
async function setDoc(collection, docId, data, merge = true) {
    await exports.db.collection(collection).doc(docId).set(data, { merge });
}
/**
 * Delete a document.
 */
async function deleteDoc(collection, docId) {
    await exports.db.collection(collection).doc(docId).delete();
}
//# sourceMappingURL=firestore.js.map