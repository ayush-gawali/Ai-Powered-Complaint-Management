import {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  updateComplaintStatus,
  assignDepartment,
  assignOfficer,
  updateComplaintPriority,
  confirmComplaint,
  getComplaintHistory,
} from "../services/complaint.service.js";


// ======================================================
// CREATE
// ======================================================

export const create = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      priority,
      location,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const complaint = await createComplaint({
      title,
      description,
      category,
      priority,
      location,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      data: complaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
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
    const {
      page = 1,
      limit = 10,
      status,
      category,
      priority,
      department,
    } = req.query;

    const result = await getComplaints({
      user: req.user,
      page: Number(page),
      limit: Number(limit),
      status,
      category,
      priority,
      department,
    });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET SINGLE
// ======================================================

export const getOne = async (req, res) => {
  try {
    const complaint = await getComplaintById(
      req.params.id,
      req.user
    );

    res.status(200).json({
      success: true,
      data: complaint,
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
    const complaint = await updateComplaint({
      id: req.params.id,
      data: req.body,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      data: complaint,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE
// ======================================================

export const remove = async (req, res) => {
  try {
    await deleteComplaint({
      id: req.params.id,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(403).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// STATUS
// ======================================================

export const updateStatus = async (req, res) => {
  try {
    const { status, note } = req.body;

    const allowedStatuses = [
      "submitted",
      "under_review",
      "assigned",
      "in_progress",
      "resolved",
      "rejected",
      "reopened",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint status",
      });
    }

    const complaint = await updateComplaintStatus({
      id: req.params.id,
      status,
      user: req.user,
      note,
    });

    res.status(200).json({
      success: true,
      message: "Complaint status updated",
      data: complaint,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DEPARTMENT
// ======================================================

export const assignDept = async (req, res) => {
  try {
    const { departmentId } = req.body;

    if (!departmentId) {
      return res.status(400).json({
        success: false,
        message: "Department ID is required",
      });
    }

    const complaint = await assignDepartment({
      id: req.params.id,
      departmentId,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      message: "Department assigned successfully",
      data: complaint,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// OFFICER
// ======================================================

export const assignOfficerToComplaint = async (
  req,
  res
) => {
  try {
    const { officerId } = req.body;

    if (!officerId) {
      return res.status(400).json({
        success: false,
        message: "Officer ID is required",
      });
    }

    const complaint = await assignOfficer({
      id: req.params.id,
      officerId,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      message: "Officer assigned successfully",
      data: complaint,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// PRIORITY
// ======================================================

export const updatePriority = async (req, res) => {
  try {
    const { priority } = req.body;

    const allowedPriorities = [
      "low",
      "medium",
      "high",
      "critical",
    ];

    if (!allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority",
      });
    }

    const complaint = await updateComplaintPriority({
      id: req.params.id,
      priority,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      message: "Priority updated successfully",
      data: complaint,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// COMMUNITY CONFIRMATION
// ======================================================

export const confirm = async (req, res) => {
  try {
    const complaint = await confirmComplaint({
      id: req.params.id,
      userId: req.user._id,
    });

    res.status(200).json({
      success: true,
      message: "Complaint confirmed",
      data: {
        confirmations: complaint.confirmations,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// HISTORY
// ======================================================

export const history = async (req, res) => {
  try {
    const historyData = await getComplaintHistory({
      id: req.params.id,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      data: historyData,
    });
  } catch (error) {
    res.status(403).json({
      success: false,
      message: error.message,
    });
  }
};