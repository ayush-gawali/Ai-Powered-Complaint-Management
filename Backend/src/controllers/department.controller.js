import {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../services/department.service.js";


// ======================================================
// CREATE
// ======================================================

export const create = async (req, res) => {
  try {
    const {
      name,
      code,
      description,
      categories,
      wards,
      contact,
      sla,
    } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: "Name and code are required",
      });
    }

    const department = await createDepartment({
      name,
      code,
      description,
      categories,
      wards,
      contact,
      sla,
    });

    res.status(201).json({
      success: true,
      message: "Department created successfully",
      data: department,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL
// ======================================================

export const getAll = async (req, res) => {
  try {
    const activeOnly =
      req.query.activeOnly === "true";

    const departments = await getDepartments({
      activeOnly,
    });

    res.status(200).json({
      success: true,
      data: departments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ONE
// ======================================================

export const getOne = async (req, res) => {
  try {
    const department =
      await getDepartmentById(req.params.id);

    res.status(200).json({
      success: true,
      data: department,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// UPDATE
// ======================================================

export const update = async (req, res) => {
  try {
    const department =
      await updateDepartment(
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data: department,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE / DISABLE
// ======================================================

export const remove = async (req, res) => {
  try {
    await deleteDepartment(req.params.id);

    res.status(200).json({
      success: true,
      message: "Department disabled successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};