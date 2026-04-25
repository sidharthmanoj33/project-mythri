import Community from "../Models/communityModel.js"; // Import Community model

// ✅ Add New Community Experience (or Post)
export const addCommunityExperience = async (req, res) => {
  try {
    const { content } = req.body;

    // Validate required fields
    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    // Get first name directly from the JWT decoded data (populated in jwtMiddleware)
    const { firstName } = req.user;

    // Function to reset time to midnight (00:00:00)
    const resetTime = (date) => {
      date.setHours(0, 0, 0, 0); // Set time to 00:00:00
      return date;
    };

    // Create new community post with firstName and content
    const newCommunityExperience = new Community({
      firstName, // User's first name
      content,   // Content of the community post
      createdAt: resetTime(new Date()), // Set the date with time reset to midnight
    });

    await newCommunityExperience.save();
    
    res.status(201).json({ message: "Community experience added successfully!", community: newCommunityExperience });
  } catch (error) {
    console.error("❌ Error adding community experience:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};
export const getCommunityExperiences = async (req, res) => {
    try {
      // Retrieve all community experiences sorted by createdAt (in descending order)
      const communityExperiences = await Community.find().sort({ createdAt: -1 });
  
      if (communityExperiences.length === 0) {
        return res.status(404).json({ message: "No community experiences found." });
      }
  
      res.status(200).json({ message: "Community experiences fetched successfully!", communityExperiences });
    } catch (error) {
      console.error("❌ Error fetching community experiences:", error);
      res.status(500).json({ message: "Internal server error", error });
    }
  };
  // ✅ Delete Community Experience
  export const deleteCommunityExperience = async (req, res) => {
    try {
      // Log the entire params to check if id is being passed correctly
      console.log("Request Parameters:", req.params);
  
      // Extract the community experience ID from the request parameters
      const { experienceId } = req.params;
      console.log("Extracted ID:", experienceId);
  
      if (!experienceId) {
        return res.status(400).json({ message: "No experience ID provided in the request" });
      }
  
      // Find and delete the community experience by ID
      const deletedExperience = await Community.findByIdAndDelete(experienceId);
  
      if (!deletedExperience) {
        return res.status(404).json({ message: "Community experience not found." });
      }
  
      res.status(200).json({ message: "Community experience deleted successfully!" });
    } catch (error) {
      console.error("❌ Error deleting community experience:", error);
      res.status(500).json({ message: "Internal server error", error });
    }
  };
  
  
