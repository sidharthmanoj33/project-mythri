const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const jwtMiddleware = require('../Middleware/jwtMiddleware');
const multerMiddleware=require('../Middleware/multerMiddleware') ;
const userController = require("../Controller/userController");
const workController=require('../Controller/workController')
const communityController=require('../Controller/communityController')
const workRegistrationController=require('../Controller/workRegistrationController')
const completedWorkController = require("../Controller/completedWorkController");
const router = new express.Router();

// Ensure `uploads/` folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
   fs.mkdirSync(uploadDir, { recursive: true }); 
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); 
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// ✅ User Authentication Routes
router.post("/register", userController.registerController);
router.post("/login", userController.loginController);

// ✅ Protected Routes (Require JWT Authentication)
router.put("/updateprofile", jwtMiddleware, multerMiddleware.single("profilePhoto"), userController.updateUserProfile);

router.post("/addwork", jwtMiddleware, workController.addWorkController);

router.get("/getworks", workController.getWorksController);

router.delete("/deletework/:workId", jwtMiddleware, workController.deleteWorkController);
router.post("/addexperience", jwtMiddleware, communityController.addCommunityExperience);
router.get("/getexperiences", jwtMiddleware, communityController.getCommunityExperiences); 
router.delete("/deleteexperience/:experienceId", jwtMiddleware, communityController.deleteCommunityExperience);

// ✅ Admin Routes (Future Expansion, requires role-based middleware)
// router.get("/all-users", adminMiddleware, userController.getAllUsers);
router.post("/register-work", jwtMiddleware, workRegistrationController.registerWork); // ✅ Register for work
router.get("/work-registrations/:workId", jwtMiddleware, workRegistrationController.getRegisteredUsersForWork); 
router.put("/work-registration/:registrationId/update-status", jwtMiddleware, workRegistrationController.updateRegistrationStatus);
router.get("/work-registration/accepted-works", jwtMiddleware, workRegistrationController.getAcceptedWorks);
router.put("/work/:workId/update-status", workController.updateWorkStatus);
router.put("/work-registration/:registrationId/assign-points", jwtMiddleware, workRegistrationController.assignPoints);
router.get("/top-volunteers", userController.getTopVolunteers);
router.put("/update-work-completion", jwtMiddleware, workRegistrationController.updateWorkCompletion);
router.get("/completed-works", jwtMiddleware, userController.getCompletedWorks);
router.post(
  "/add-completed-work",
  jwtMiddleware,  // Ensure only logged-in users (admins) can add details
  multerMiddleware.array("workImages", 5),  // Allow up to 5 images
  completedWorkController.addCompletedWorkDetails
);
// ✅ Get specific completed work details
router.get("/completed-works-details", completedWorkController.getCompletedWorksDetails);
router.delete("/completed-works-details/:id", completedWorkController.deleteCompletedWork);

module.exports = router;
