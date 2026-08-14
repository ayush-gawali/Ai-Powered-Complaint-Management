import Complaint from "../models/Complaint.js";
import ComplaintHistory from "../models/ComplaintHistory.js";
import {
  findDepartmentByCategoryAndWard,
} from "./department.service.js";

// ======================================================
// CREATE COMPLAINT
// ======================================================

export const createComplaint = async ({
  title,
  description,
  category,
  priority,
  location,
  createdBy,
}) => {

  const department =
    await findDepartmentByCategoryAndWard({
      category,
      ward: location?.ward,
    });

  const complaint = await Complaint.create({
    title,
    description,
    category,
    priority,
    location,
    createdBy,
    department: department?._id || null,
    status: department
      ? "assigned"
      : "submitted",
  });

  await ComplaintHistory.create({
    complaint: complaint._id,
    action: "created",
    performedBy: createdBy,
    note: "Complaint created",
  });

  if (department) {
    await ComplaintHistory.create({
      complaint: complaint._id,
      action: "department_assigned",
      newValue: department._id,
      performedBy: createdBy,
      note: `Automatically assigned to ${department.name}`,
    });
  }

  return complaint;
};


// ======================================================
// GET ALL COMPLAINTS
// ======================================================

export const getComplaints = async ({
  user,
  page = 1,
  limit = 10,
  status,
  category,
  priority,
  department,
}) => {
  const filter = {};

  /*
   * Citizens should only see their own complaints.
   *
   * Admins and department officers can see
   * complaints according to their permissions.
   */

  if (user.role === "citizen") {
    filter.createdBy = user._id;
  }

  if (status) {
    filter.status = status;
  }

  if (category) {
    filter.category = category;
  }

  if (priority) {
    filter.priority = priority;
  }

  if (department) {
    filter.department = department;
  }

  const skip = (page - 1) * limit;

  const [complaints, total] = await Promise.all([
    Complaint.find(filter)
      .populate("createdBy", "name email")
      .populate("department", "name")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Complaint.countDocuments(filter),
  ]);

  return {
    complaints,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};


// ======================================================
// GET SINGLE COMPLAINT
// ======================================================

export const getComplaintById = async (id, user) => {
  const complaint = await Complaint.findById(id)
    .populate("createdBy", "name email phone")
    .populate("department", "name")
    .populate("assignedTo", "name email");

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  /*
   * Citizen can only access their own complaint.
   */

  if (
    user.role === "citizen" &&
    complaint.createdBy._id.toString() !== user._id.toString()
  ) {
    throw new Error("You are not allowed to access this complaint");
  }

  return complaint;
};


// ======================================================
// UPDATE COMPLAINT
// ======================================================

export const updateComplaint = async ({
  id,
  data,
  user,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  /*
   * Citizen can update only their own complaint.
   */

  if (
    user.role === "citizen" &&
    complaint.createdBy.toString() !== user._id.toString()
  ) {
    throw new Error("You are not allowed to update this complaint");
  }

  const allowedFields = [
    "title",
    "description",
    "category",
    "location",
  ];

  const changes = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      changes[field] = data[field];
    }
  }

  Object.assign(complaint, changes);

  await complaint.save();

  return complaint;
};


// ======================================================
// DELETE COMPLAINT
// ======================================================

export const deleteComplaint = async ({
  id,
  user,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  /*
   * Only admins can delete complaints.
   */

  if (
    user.role !== "admin" &&
    user.role !== "super_admin"
  ) {
    throw new Error(
      "You do not have permission to delete complaints"
    );
  }

  await complaint.deleteOne();

  return true;
};


// ======================================================
// UPDATE STATUS
// ======================================================

export const updateComplaintStatus = async ({
  id,
  status,
  user,
  note,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  const oldStatus = complaint.status;

  complaint.status = status;

  if (status === "resolved") {
    complaint.resolution.resolvedAt = new Date();
    complaint.resolution.resolvedBy = user._id;
  }

  await complaint.save();

  await ComplaintHistory.create({
    complaint: complaint._id,
    action:
      status === "resolved"
        ? "resolved"
        : "status_changed",
    oldValue: oldStatus,
    newValue: status,
    performedBy: user._id,
    note,
  });

  return complaint;
};


// ======================================================
// ASSIGN DEPARTMENT
// ======================================================

export const assignDepartment = async ({
  id,
  departmentId,
  user,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  const oldDepartment = complaint.department;

  complaint.department = departmentId;

  if (complaint.status === "submitted") {
    complaint.status = "assigned";
  }

  await complaint.save();

  await ComplaintHistory.create({
    complaint: complaint._id,
    action: "department_assigned",
    oldValue: oldDepartment,
    newValue: departmentId,
    performedBy: user._id,
  });

  return complaint;
};


// ======================================================
// ASSIGN OFFICER
// ======================================================

export const assignOfficer = async ({
  id,
  officerId,
  user,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  const oldOfficer = complaint.assignedTo;

  complaint.assignedTo = officerId;

  if (complaint.status === "submitted") {
    complaint.status = "assigned";
  }

  await complaint.save();

  await ComplaintHistory.create({
    complaint: complaint._id,
    action: "officer_assigned",
    oldValue: oldOfficer,
    newValue: officerId,
    performedBy: user._id,
  });

  return complaint;
};


// ======================================================
// UPDATE PRIORITY
// ======================================================

export const updateComplaintPriority = async ({
  id,
  priority,
  user,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  const oldPriority = complaint.priority;

  complaint.priority = priority;

  await complaint.save();

  await ComplaintHistory.create({
    complaint: complaint._id,
    action: "priority_changed",
    oldValue: oldPriority,
    newValue: priority,
    performedBy: user._id,
  });

  return complaint;
};


// ======================================================
// COMMUNITY CONFIRMATION
// ======================================================

export const confirmComplaint = async ({
  id,
  userId,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  const alreadyConfirmed = complaint.confirmedBy.some(
    (user) => user.toString() === userId.toString()
  );

  if (alreadyConfirmed) {
    throw new Error(
      "You have already confirmed this complaint"
    );
  }

  complaint.confirmedBy.push(userId);

  complaint.confirmations =
    complaint.confirmedBy.length;

  await complaint.save();

  await ComplaintHistory.create({
    complaint: complaint._id,
    action: "confirmed",
    performedBy: userId,
    note: "Community member confirmed the complaint",
  });

  return complaint;
};


// ======================================================
// GET COMPLAINT HISTORY
// ======================================================

export const getComplaintHistory = async ({
  id,
  user,
}) => {
  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new Error("Complaint not found");
  }

  if (
    user.role === "citizen" &&
    complaint.createdBy.toString() !== user._id.toString()
  ) {
    throw new Error(
      "You are not allowed to access this complaint history"
    );
  }

  return ComplaintHistory.find({
    complaint: id,
  })
    .populate("performedBy", "name email role")
    .sort({ createdAt: 1 });
};