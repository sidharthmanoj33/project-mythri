const Work = require("../Models/workModel");
const User = require("../Models/userModel");
const WorkRegistration = require("../Models/workRegistrationModel");
const mongoose = require("mongoose");

exports.addWorkController = async (req, res) => {
  try {
    console.log(req.user.isAdmin);
    console.log("aa");
    
    console.log(req.user);
    
    // Ensure only admins can add work
    if (!req.user || !req.user.isAdmin) {
      return res.status(403).json({ message: "Access denied! Admins only." });
    }

    const { workName, workPlace, workType } = req.body;

    if (!workName || !workPlace || !workType) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newWork = new Work({ workName, workPlace, workType });
    await newWork.save();

    res.status(201).json({ message: "Work added successfully!", work: newWork });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
exports.getWorksController = async (req, res) => {
    try {
      const works = await Work.find(); // Fetch all work entries from DB
      res.status(200).json(works);
    } catch (error) {
      console.error("Error fetching works:", error);
      res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
  };
  exports.deleteWorkController = async (req, res) => {
    try {
      // Check if the user is an admin
      if (!req.user || !req.user.isAdmin) {
        return res.status(403).json({ message: "Access denied! Admins only." });
      }
  
      const { workId } = req.params;
  
      // Check if work exists
      const work = await Work.findById(workId);
      if (!work) {
        return res.status(404).json({ message: "Work not found!" });
      }
  
      await Work.findByIdAndDelete(workId);
      res.status(200).json({ message: "Work deleted successfully!" });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
  };
  exports.updateWorkStatus = async (req, res) => {
    try {
        const { workId } = req.params;
        const { workStatus, usersPoints } = req.body;

        if (!mongoose.Types.ObjectId.isValid(workId)) {
            return res.status(400).json({ message: "Invalid work ID format" });
        }

        if (!["ongoing", "completed"].includes(workStatus)) {
            return res.status(400).json({ message: "Invalid work status" });
        }

        const work = await Work.findById(workId);
        if (!work) {
            return res.status(404).json({ message: "Work not found" });
        }

        // 🚀 Skip update if already completed
        if (work.workStatus === "completed") {
            return res.status(400).json({ message: "Work is already marked as completed, points cannot be updated again." });
        }

        work.workStatus = workStatus;
        await work.save();

        if (workStatus === "completed") {
            if (!Array.isArray(usersPoints)) {
                return res.status(400).json({ message: "Invalid user points data format" });
            }

            // Convert array to object for lookup
            const userPoints = {};
            usersPoints.forEach(({ userId, points }) => {
                userPoints[userId] = points;
            });

            const registrations = await WorkRegistration.find({ workId, status: "accepted" });

            for (const registration of registrations) {
                const user = await User.findById(registration.userId);
                if (user) {
                    // ✅ Ensure completedWorks is initialized
                    if (!Array.isArray(user.completedWorks)) {
                        user.completedWorks = [];
                    }

                    if (!user.completedWorks.includes(workId)) {
                        user.completedWorks.push(workId);
                        user.completedWork += 1; // Increment completed work count
                    }

                    // 🛑 Prevent duplicate points update
                    if (!registration.pointsGiven) {
                        user.points += userPoints[user._id] || 0;
                        registration.pointsGiven = true;
                        await registration.save();
                    }

                    await user.save();
                }
            }
        }

        const updatedUsers = await User.find({ _id: { $in: usersPoints.map(u => u.userId) } })
            .select("name points completedWork completedWorks");

        res.status(200).json({
            message: `Work status updated to ${workStatus} successfully!`,
            updatedUsers,
        });

    } catch (error) {
        console.error("❌ Error updating work status:", error);
        res.status(500).json({ message: "Server error while updating work status." });
    }
};





  
  
  
  
  
  
