const users = require('../Models/userModel');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
 


// ✅ Registration Controller
exports.registerController = async (req, res) => {
  try {
    const { firstName, lastName, address, phone, email, password } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !address || !phone || !email || !password) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Check if the user already exists
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user
    const newUser = new users({ firstName, lastName, address, phone, email, password: hashedPassword });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully!" });

  } catch (error) {
    console.error("❌ Registration Error:", error);

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }

    res.status(500).json({ message: "Internal Server Error" });
  }
};


// ✅ Login Controller (Ensure Profile Photo is Returned)


exports.loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Ensure user is fetched from DB
    const user = await users.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Check if password is correct
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // ✅ Ensure token includes isAdmin
    const token = jwt.sign(
      { userId: user._id, isAdmin: user.isAdmin }, 
      process.env.JWT_PASSWORD, 
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      isAdmin: user.isAdmin,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      address: user.address,
      phone: user.phone,
      profilePhoto: user.profilePhoto || "",
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


// ✅ Profile Photo Upload Controller
exports.uploadProfilePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const profilePhotoPath = `/uploads/${req.file.filename}`;

    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID found in request." });
    }

    const updatedUser = await users.findByIdAndUpdate(
      userId,
      { profilePhoto: profilePhotoPath },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Return updated user details
    res.status(200).json({
      message: "Profile photo updated successfully!",
      user: updatedUser, // Ensure updated profilePhoto is sent back
    });

  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: "Error uploading profile photo" });
  }
};

// ✅ Get User Profile Controller
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID found in request." });
    }

    const user = await users.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Profile Fetch Error:", error);
    res.status(500).json({ message: "Error fetching profile" });
  }
};

// ✅ Update User Profile Controller
exports.updateUserProfile = async (req, res) => {
  console.log("✅ Inside updateUserProfile");

  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized: No user ID found in request." });
  }

  console.log("🔹 Received Data:", req.body);
  console.log("🔹 Uploaded File:", req.file); // ✅ Debug uploaded file

  const { firstName, lastName, address, phone, email } = req.body;

  // ✅ Ensure profilePhoto is updated correctly
  const profilePhoto = req.file ? req.file.filename : undefined;

  try {
    const updateFields = { firstName, lastName, address, phone, email };
    
    // ✅ Only update profilePhoto if a new file is uploaded
    if (profilePhoto) {
      updateFields.profilePhoto = profilePhoto;
    }

    const updatedProfile = await users.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true }
    );

    console.log("✅ Updated Profile:", updatedProfile);

    res.status(200).json(updatedProfile);
  } catch (error) {
    console.error("❌ Profile Update Error:", error);
    res.status(500).json({ message: "Error updating profile" });
  }
};
exports.getTopVolunteers = async (req, res) => {
  try {
    const topVolunteers = await users.aggregate([
      {
        $lookup: {
          from: "workregistrations",
          localField: "_id",
          foreignField: "userId",
          as: "registrations"
        }
      },
      { $unwind: "$registrations" },
      {
        $lookup: {
          from: "works",
          localField: "registrations.workId",
          foreignField: "_id",
          as: "workDetails"
        }
      },
      { $unwind: "$workDetails" },
      { $match: { "workDetails.workStatus": "completed" } },
      {
        $group: {
          _id: "$_id",
          firstName: { $first: "$firstName" },
          lastName: { $first: "$lastName" },
          profilePhoto: { $first: "$profilePhoto" },
          totalPoints: { $sum: "$registrations.points" }, // Dynamically sum completed work points
          completedWorkCount: { $sum: 1 }, // Count number of completed works
          completedWorks: {
            $push: {
              workName: "$workDetails.workName",
              workPlace: "$workDetails.workPlace",
              workType: "$workDetails.workType",
              workStatus: "$workDetails.workStatus",
              points: "$registrations.points"
            }
          }
        }
      },
      { $sort: { totalPoints: -1, completedWorkCount: -1 } }, // Sort by correct points
      { $limit: 3 } // Get top 3 volunteers
    ]);

    res.status(200).json({ success: true, topVolunteers });
  } catch (error) {
    console.error("❌ Error fetching top volunteers:", error);
    res.status(500).json({ success: false, message: "Server error!" });
  }
};


// Import Work model
exports.getCompletedWorks = async (req, res) => {
  try {
    const result = await users.aggregate([
      {
        $lookup: {
          from: "workregistrations",
          localField: "_id",
          foreignField: "userId",
          as: "registrations"
        }
      },
      { $unwind: "$registrations" },
      {
        $lookup: {
          from: "works",
          localField: "registrations.workId",
          foreignField: "_id",
          as: "workDetails"
        }
      },
      { $unwind: "$workDetails" },
      { $match: { "workDetails.workStatus": "completed" } },
      {
        $group: {
          _id: "$_id",
          firstName: { $first: "$firstName" },
          lastName: { $first: "$lastName" },
          email: { $first: "$email" },
          totalPoints: { $sum: "$registrations.points" },
          completedWorks: {
            $push: {
              workName: "$workDetails.workName",
              workPlace: "$workDetails.workPlace",
              points: "$registrations.points"
            }
          }
        }
      }
    ]);

    res.status(200).json(result);
  } catch (error) {
    console.error("❌ Error fetching completed works:", error);
    res.status(500).json({ message: "Server error while fetching completed works." });
  }
};



