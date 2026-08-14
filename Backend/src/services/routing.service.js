import { findDepartmentByCategoryAndWard, } from "./department.service.js";


export const routeComplaint = async (
    complaint
) => {
    if (!complaint.category) {
        return null;
    }

    const department =
        await findDepartmentByCategoryAndWard({
            category: complaint.category,
            ward: complaint.location?.ward,
        });

    if (!department) {
        return null;
    }

    return department;
};