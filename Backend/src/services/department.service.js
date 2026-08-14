import Department from "../models/Department.js";


// ======================================================
// CREATE DEPARTMENT
// ======================================================

export const createDepartment = async (data) => {
  const existingDepartment = await Department.findOne({
    $or: [
      { name: data.name },
      { code: data.code.toUpperCase() },
    ],
  });

  if (existingDepartment) {
    throw new Error(
      "Department with this name or code already exists"
    );
  }

  const department = await Department.create({
    ...data,
    code: data.code.toUpperCase(),
  });

  return department;
};


// ======================================================
// GET ALL DEPARTMENTS
// ======================================================

export const getDepartments = async ({
  activeOnly = false,
}) => {
  const filter = {};

  if (activeOnly) {
    filter.isActive = true;
  }

  return Department.find(filter)
    .sort({ name: 1 });
};


// ======================================================
// GET SINGLE DEPARTMENT
// ======================================================

export const getDepartmentById = async (id) => {
  const department = await Department.findById(id);

  if (!department) {
    throw new Error("Department not found");
  }

  return department;
};


// ======================================================
// UPDATE DEPARTMENT
// ======================================================

export const updateDepartment = async (
  id,
  data
) => {
  const department = await Department.findById(id);

  if (!department) {
    throw new Error("Department not found");
  }

  if (data.code) {
    data.code = data.code.toUpperCase();
  }

  Object.assign(department, data);

  await department.save();

  return department;
};


// ======================================================
// DELETE / DISABLE DEPARTMENT
// ======================================================

export const deleteDepartment = async (id) => {
  const department = await Department.findById(id);

  if (!department) {
    throw new Error("Department not found");
  }

  /*
   * We don't physically delete the department.
   * Instead, disable it.
   */

  department.isActive = false;

  await department.save();

  return department;
};


// ======================================================
// FIND DEPARTMENT BY CATEGORY
// ======================================================

export const findDepartmentByCategory = async (
  category
) => {
  return Department.findOne({
    categories: category,
    isActive: true,
  });
};


// ======================================================
// FIND DEPARTMENT BY CATEGORY + WARD
// ======================================================

export const findDepartmentByCategoryAndWard = async ({
  category,
  ward,
}) => {
  /*
   * First try to find a department that handles
   * both the category and ward.
   */

  let department = await Department.findOne({
    categories: category,
    wards: ward,
    isActive: true,
  });

  /*
   * If no ward-specific department exists,
   * fall back to category.
   */

  if (!department) {
    department = await Department.findOne({
      categories: category,
      isActive: true,
    });
  }

  return department;
};