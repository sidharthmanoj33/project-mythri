
import { commonAPI } from "./commonApi";
import SERVER_URL from "./server_url";

export const registerAPI = async (reqBody) => {
   try {
     console.log("Sending API request to:", `${SERVER_URL}/register`);
     return await commonAPI("POST", `${SERVER_URL}/register`, reqBody);
   } catch (error) {
     console.error("Registration failed:", error.response?.data || error.message);
     throw error;
   }
 };
 
export const loginAPI=async(reqBody)=>{
   return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}
export const updateUserProfileAPI = async (reqBody,reqHeader) => {
   return await commonAPI("PUT", `${SERVER_URL}/updateprofile`, reqBody,reqHeader)
};
export const addWorkAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${SERVER_URL}/addwork`, reqBody, reqHeader);
};
export const getWorksAPI = async () => {
  try {
    return await commonAPI("GET", `${SERVER_URL}/getworks`);
  } catch (error) {
    console.error("Error fetching work data:", error.response?.data || error.message);
    throw error;
  }
};
export const deleteWorkAPI = async (workId, reqHeader) => {
  return await commonAPI("DELETE", `${SERVER_URL}/deletework/${workId}`, {}, reqHeader);
};
export const addExperienceAPI = async (reqBody, reqHeader) => {
  try {
    // Call the API endpoint for adding a community experience
    return await commonAPI("POST", `${SERVER_URL}/addexperience`, reqBody, reqHeader);
  } catch (error) {
    console.error("Error adding community experience:", error.response?.data || error.message);
    throw error;
  }
};
export const getExperienceAPI = async (reqHeader) => {
  try {
    // Call the API endpoint for getting community experiences
    return await commonAPI("GET", `${SERVER_URL}/getexperiences`, {}, reqHeader);
  } catch (error) {
    console.error("Error fetching community experiences:", error.response?.data || error.message);
    throw error;
  }
};
export const deleteExperienceAPI = async (experienceId, reqHeader) => {
  try {
    // Call the API endpoint for deleting a community experience by ID
    return await commonAPI("DELETE", `${SERVER_URL}/deleteexperience/${experienceId}`, {}, reqHeader);
  } catch (error) {
    console.error("Error deleting community experience:", error.response?.data || error.message);
    throw error;
  }
};
export const registerWorkAPI = async (reqBody, reqHeader) => {
  try {
    return await commonAPI("POST", `${SERVER_URL}/register-work`, reqBody, reqHeader);
  } catch (error) {
    console.error("Error registering for work:", error.response?.data || error.message);
    throw error;
  }
};

export const getRegisteredUsersForWorkAPI = async (workId, reqHeader) => {
  try {
    return await commonAPI("GET", `${SERVER_URL}/work-registrations/${workId}`, {}, reqHeader);
  } catch (error) {
    console.error("Error fetching registered users:", error.response?.data || error.message);
    throw error;
  }
};
export const updateRegistrationStatusAPI = async (registrationId, reqBody, reqHeader) => {
  try {
    if (!registrationId) throw new Error("❌ Registration ID is missing!");

    return await commonAPI(
      "PUT",
      `${SERVER_URL}/work-registration/${registrationId}/update-status`, 
      reqBody, 
      reqHeader
    );
  } catch (error) {
    console.error("Error updating registration status:", error.response?.data || error.message);
    throw error;
  }
};
export const getAcceptedWorksAPI = async (reqHeader) => {
  try {
    return await commonAPI("GET", `${SERVER_URL}/work-registration/accepted-works`, {}, reqHeader);
  } catch (error) {
    console.error("Error fetching accepted works:", error.response?.data || error.message);
    throw error;
  }
};
export const updateWorkStatusAPI = async (workId, reqBody, reqHeader) => {
  try {
    if (!workId) throw new Error("❌ Work ID is missing!");

    console.log("📤 Sending Update Work Status Request");
    console.log("📌 Work ID:", workId);
    console.log("📌 Request Body:", reqBody);
    console.log("📌 Request Headers:", reqHeader);

    const response = await commonAPI(
      "PUT",
      `${SERVER_URL}/work/${workId}/update-status`,
      reqBody,
      reqHeader
    );

    console.log("✅ API Response:", response.data);
    return response;
  } catch (error) {
    console.error("❌ Error updating work status:", error.response?.data || error.message);
    throw error;
  }
};

export const assignPointsAPI = async (registrationId, reqBody, reqHeader) => {
  try {
    if (!registrationId) throw new Error("❌ Registration ID is missing!");

    return await commonAPI(
      "PUT",
      `${SERVER_URL}/work-registration/${registrationId}/assign-points`, 
      reqBody, 
      reqHeader
    );
  } catch (error) {
    console.error("Error assigning points:", error.response?.data || error.message);
    throw error;
  }
};
export const getLeaderboardAPI = async () => {
  try {
    return await commonAPI("GET", `${SERVER_URL}/top-volunteers`);
  } catch (error) {
    console.error("❌ Error fetching leaderboard data:", error.response?.data || error.message);
    throw error;
  }
};
export const addCompletedWorkDetailsAPI = async (formData, reqHeader) => {
  try {
    return await commonAPI(
      "POST",
      `${SERVER_URL}/add-completed-work`,
      formData,
      {
        ...reqHeader,
        "Content-Type": "multipart/form-data", // Important for file upload
      }
    );
  } catch (error) {
    console.error("❌ Error adding completed work:", error.response?.data || error.message);
    throw error;
  }
};
// ✅ Get all completed works
export const getCompletedWorksDetailsAPI = async () => {
  try {
    return await commonAPI("GET", `${SERVER_URL}/completed-works-details`);
  } catch (error) {
    console.error("❌ Error fetching completed works:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ Delete a completed work by ID
export const deleteCompletedWorkAPI = async (id) => {
  try {
    return await commonAPI("DELETE", `${SERVER_URL}/completed-works-details/${id}`);
  } catch (error) {
    console.error("❌ Error deleting completed work:", error.response?.data || error.message);
    throw error;
  }
};







