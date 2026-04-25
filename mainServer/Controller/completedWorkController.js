const CompletedWork = require("../Models/completedWorkModel");
const Work = require("../Models/workModel");

// ✅ Mark Work as Completed (Admin Only)


exports.addCompletedWorkDetails = async (req, res) => {
    try {
      const { workName, completionDate, additionalDescription } = req.body;
  
      // ✅ Handle Image Uploads
      const workImages = req.files ? req.files.map((file) => file.path) : [];
  
      const completedWork = new CompletedWork({
        workName,
        completionDate,
        additionalDescription,
        workImages,
      });
  
      await completedWork.save();
  
      res.status(201).json({ message: "Completed work details added", completedWork });
    } catch (error) {
      console.error("❌ Error adding completed work details:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };

  exports.getCompletedWorksDetails = async (req, res) => {
    try {
      // No need to populate anything, just return all completed work entries
      const completedWorks = await CompletedWork.find();
      res.status(200).json(completedWorks);
    } catch (error) {
      console.error("❌ Error fetching completed works:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };
  
  exports.deleteCompletedWork = async (req, res) => {
    try {
      const { id } = req.params;
  
      const deletedWork = await CompletedWork.findByIdAndDelete(id);
  
      if (!deletedWork) {
        return res.status(404).json({ error: "Completed work not found" });
      }
  
      res.status(200).json({ message: "Completed work deleted successfully", deletedWork });
    } catch (error) {
      console.error("❌ Error deleting completed work:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };
  