import express from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
  updateStatus,
  assignDept,
  assignOfficerToComplaint,
  updatePriority,
  confirm,
  history,
} from "../controllers/complaint.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();


// ======================================================
// BASIC COMPLAINT APIs
// ======================================================

router.post(
  "/",
  authenticate,
  authorizeRoles("citizen"),
  create
);

router.get(
  "/",
  authenticate,
  getAll
);

router.get(
  "/:id",
  authenticate,
  getOne
);

router.patch(
  "/:id",
  authenticate,
  authorizeRoles("citizen"),
  update
);

router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin", "super_admin"),
  remove
);


// ======================================================
// WORKFLOW APIs
// ======================================================

router.patch(
  "/:id/status",
  authenticate,
  authorizeRoles(
    "department_officer",
    "admin",
    "super_admin"
  ),
  updateStatus
);


router.patch(
  "/:id/department",
  authenticate,
  authorizeRoles(
    "admin",
    "super_admin"
  ),
  assignDept
);


router.patch(
  "/:id/officer",
  authenticate,
  authorizeRoles(
    "department_officer",
    "admin",
    "super_admin"
  ),
  assignOfficerToComplaint
);


router.patch(
  "/:id/priority",
  authenticate,
  authorizeRoles(
    "department_officer",
    "admin",
    "super_admin"
  ),
  updatePriority
);


// ======================================================
// COMMUNITY
// ======================================================

router.post(
  "/:id/confirm",
  authenticate,
  authorizeRoles(
    "citizen",
    "department_officer",
    "admin",
    "super_admin"
  ),
  confirm
);


// ======================================================
// HISTORY
// ======================================================

router.get(
  "/:id/history",
  authenticate,
  history
);

export default router;