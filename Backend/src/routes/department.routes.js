import express from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/department.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();


// ======================================================
// GET DEPARTMENTS
// ======================================================

router.get(
  "/",
  authenticate,
  getAll
);


// ======================================================
// GET SINGLE DEPARTMENT
// ======================================================

router.get(
  "/:id",
  authenticate,
  getOne
);


// ======================================================
// CREATE DEPARTMENT
// ======================================================

router.post(
  "/",
  authenticate,
  authorizeRoles("admin", "super_admin"),
  create
);


// ======================================================
// UPDATE DEPARTMENT
// ======================================================

router.patch(
  "/:id",
  authenticate,
  authorizeRoles("admin", "super_admin"),
  update
);


// ======================================================
// DISABLE DEPARTMENT
// ======================================================

router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin", "super_admin"),
  remove
);

export default router;