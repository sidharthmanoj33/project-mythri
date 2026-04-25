const WorkRegistration = require("../Models/workRegistrationModel");
const User=require('../Models/userModel')
const Work=require('../Models/workModel')
const mongoose = require("mongoose");
// ✅ Register a User for Work
exports.registerWork = async (req, res) => {
  try {
      const { workId, experience } = req.body;
      const userId = req.user ? req.user.userId : null; // Extract userId from JWT
      
      if (!userId || !workId) {
          return res.status(400).json({ message: "Missing userId or workId" });
      }

      // Fetch user details from the database
      const user = await User.findById(userId);
      if (!user) {
          return res.status(404).json({ message: "User not found." });
      }

      // Check if user already registered for the work
      const existingRegistration = await WorkRegistration.findOne({ userId, workId });
      if (existingRegistration) {
          return res.status(400).json({ message: "User already registered for this work." });
      }

      // Save registration with user's full name
      const newRegistration = new WorkRegistration({ 
          userId, 
          workId, 
          userName: `${user.firstName} ${user.lastName}`, // Construct full name
          experience 
      });

      await newRegistration.save();

      res.status(201).json({ message: "Successfully registered for work!" });
  } catch (error) {
      console.error("Error registering for work:", error);
      res.status(500).json({ message: "Error registering for work", error });
  }
};


// ✅ Get All Registered Users for a Work (Admin)
exports.getRegisteredUsersForWork = async (req, res) => {
  const { workId } = req.params;

  try {
    const registrations = await WorkRegistration.find({ workId });

    console.log("🔹 Raw Registrations (Before Populate):", registrations);

    const populatedRegistrations = await WorkRegistration.find({ workId })
      .populate("userId", "firstName lastName email");

    console.log("✅ Populated Registrations:", populatedRegistrations);

    res.status(200).json(populatedRegistrations);
  } catch (error) {
    console.error("❌ Error fetching registered users:", error);
    res.status(500).json({ message: "Error fetching registrations." });
  }
};

// ✅ Accept or Reject a User Registration
exports.updateRegistrationStatus = async (req, res) => {
  try {
    const { registrationId } = req.params; 
    const { status } = req.body; 

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // Find the registration entry
    const registration = await WorkRegistration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    // Update status and set acceptedAt if accepted
    registration.status = status;
    if (status === "accepted") {
      registration.acceptedAt = new Date(); // Set current timestamp
    } else {
      registration.acceptedAt = null; // Reset if rejected
    }

    await registration.save();

    // ✅ If accepted, store the work in the user's profile
    if (status === "accepted") {
      const user = await User.findById(registration.userId);
      if (user) {
        if (!user.acceptedWorks.includes(registration.workId)) {
          user.acceptedWorks.push(registration.workId);
          await user.save();
        }
      }
    }

    res.status(200).json({ message: `User registration ${status} successfully!` });
  } catch (error) {
    console.error("❌ Error updating registration status:", error);
    res.status(500).json({ message: "Error updating registration status." });
  }
};
// ✅ Get Accepted Works for a User
exports.getAcceptedWorks = async (req, res) => {
  try {
    const userId = req.user.userId; // Get user ID from JWT token

    // Fetch accepted works for the logged-in user
    const acceptedWorks = await WorkRegistration.find({ userId, status: "accepted" }).populate("workId");

    if (!acceptedWorks.length) {
      return res.status(200).json({ message: "No accepted works found.", data: [] });
    }

    res.status(200).json(acceptedWorks);
  } catch (error) {
    console.error("❌ Error fetching accepted works:", error);
    res.status(500).json({ message: "Server error while fetching accepted works." });
  }
};
exports.assignPoints = async (req, res) => {
  try {
    const { registrationId } = req.params;
    const { points } = req.body;

    // ✅ Correct Admin Check
    if (!req.user || !req.user.isAdmin) {
      return res.status(403).json({ message: "Access denied. Only admins can assign points." });
    }

    if (!points || points < 0) {
      return res.status(400).json({ message: "Invalid points value" });
    }

    // Fetch registration entry and populate work details
    const registration = await WorkRegistration.findById(registrationId).populate("workId");

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    const work = registration.workId; // Since we populated workId

    // ✅ Ensure user is accepted & work is completed
    if (registration.status !== "accepted") {
      return res.status(400).json({ message: "User is not accepted for this work" });
    }

    if (work.workStatus !== "completed") {
      return res.status(400).json({ message: "Work is not completed yet" });
    }

    // ✅ Assign points
    registration.points = points;
    await registration.save();

    res.status(200).json({ message: "Points assigned successfully!", data: registration });
  } catch (error) {
    console.error("❌ Error assigning points:", error);
    res.status(500).json({ message: "Server error while assigning points" });
  }
};
exports.updateWorkCompletion = async (req, res) => {
  try {
    const { registrationId, pointsAwarded } = req.body;
    console.log("📌 Debug: Received Data:", { registrationId, pointsAwarded });

    if (!registrationId) {
      return res.status(400).json({ success: false, message: "Registration ID is missing" });
    }

    // Fetch the registration entry
    const registration = await WorkRegistration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({ success: false, message: "Work registration not found" });
    }

    // Ensure registration has a userId
    if (!registration.userId) {
      return res.status(400).json({ success: false, message: "User ID missing in registration" });
    }

    console.log("Before Saving Registration:", registration.status);
    // ✅ Mark work as completed
    registration.status = "Completed";
    await registration.save();
    console.log("After Saving Registration:", registration.status);

    // ✅ Update user's completedWork & points
    const user = await User.findById(registration.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    console.log("Before Update:", { completedWork: user.completedWork, points: user.points });

    user.completedWork += 1;
    user.points += pointsAwarded;

    console.log("After Update:", { completedWork: user.completedWork, points: user.points });

    await user.save();

    // ✅ Update work status too
    const work = await Work.findById(registration.workId);
    if (work) {
      work.workStatus = "completed";
      await work.save();
    }

    res.status(200).json({ success: true, message: "Work marked as completed and points updated." });
  } catch (error) {
    console.error("❌ Error updating work completion:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};






