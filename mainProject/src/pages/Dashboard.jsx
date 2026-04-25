import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, TextField, InputAdornment, Card, CardContent } from "@mui/material";
import img2 from "../assets/profilemp.jpg";
import SERVER_URL from "../Components/services/server_url";
import { getAcceptedWorksAPI, updateUserProfileAPI } from "../Components/services/allApi";
import { toast, ToastContainer } from "react-toastify";

function Dashboard() {
  const navigate = useNavigate();
  const [totalPoints, setTotalPoints] = useState(0);
  console.log(totalPoints);
  
  const [userDetails, setUserDetails] = useState({
    fullName: "",
    address: "",
    email: "",
    phone: "",
    profilePhoto: "",
  });
  useEffect(() => {
    const fetchAcceptedWorks = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          console.error("No token found");
          return;
        }
    
        const headers = { Authorization: `Bearer ${token}` };
        const result = await getAcceptedWorksAPI(headers);
    
        console.log("📌 API Response:", result); // Log API response
    
        if (!result || !result.data) {
          console.error("❌ API returned an invalid response:", result);
          return;
        }
    
        if (!Array.isArray(result.data)) {
          console.error("❌ Expected an array, but got:", typeof result.data, result.data);
          setWorkList([]); // Ensure workList is always an array
          return;
        }
    
        setWorkList(result.data);
    
        // Ensure reduce runs only on arrays
        const calculatedPoints = result.data.reduce((sum, work) => {
          return work.workId?.workStatus === "completed" ? sum + (work.points || 0) : sum;
        }, 0);
    
        setTotalPoints(calculatedPoints);
    
      } catch (error) {
        console.error("❌ Error fetching accepted works:", error.response?.data || error.message);
        toast.error("Failed to load accepted works.");
      }
    };
    
  
    fetchAcceptedWorks();
  }, []); // ✅ Runs only once when component mounts
  
  const [existingImg, setExistingImg] = useState("");
  const [preview, setPreview] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [userUpdated, setUserUpdated] = useState(false);

  // ✅ Sample Works Data
  const [workList, setWorkList] = useState([]);
  console.log(workList);
  
   

  // ✅ Fetch user details from sessionStorage on mount and after update
  useEffect(() => {
    const existingUser = JSON.parse(sessionStorage.getItem("user"));
    if (existingUser) {
      setUserDetails({
        fullName: `${existingUser.firstName || ""} ${existingUser.lastName || ""}`.trim(),
        address: existingUser.address || "",
        email: existingUser.email || "",
        phone: existingUser.phone || "",
        profilePhoto: existingUser.profilePhoto || "",
      });
      setExistingImg(existingUser?.profilePhoto || "");
    }
  }, [userUpdated]);

  // ✅ Handle profile image preview
  useEffect(() => {
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview("");
    }
  }, [selectedFile]);

  // ✅ Handle input changes
  const handleChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  // ✅ Handle profile image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file)); // ✅ Instant Preview
    }
  };

  // ✅ Logout function
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  // ✅ Handle profile update
  const handleUpdateProfile = async () => { 
    const { fullName, address, email, phone } = userDetails;
    const nameParts = fullName.trim().split(" ");
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || ""; 
    
    
    const reqBody = new FormData();
    reqBody.append("firstName", firstName);
    reqBody.append("lastName", lastName);
    reqBody.append("address", address);
    reqBody.append("email", email);
    reqBody.append("phone", phone);

    if (selectedFile) {
      reqBody.append("profilePhoto", selectedFile);
    }

    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        "authorization": `Bearer ${token}`,
      };
      try {
        const result = await updateUserProfileAPI(reqBody, reqHeader);
        if (result.status === 200) {
          const updatedUser = result.data;
          sessionStorage.setItem("user", JSON.stringify(updatedUser)); 
          setExistingImg(updatedUser.profilePhoto || ""); 
          setSelectedFile(null); 
          setPreview(`${SERVER_URL}/uploads/${updatedUser.profilePhoto}`);
          setUserUpdated((prev) => !prev); 
          toast.success("Profile updated successfully!");
        }
      } catch (err) {
        toast.error("Failed to update profile. Try again!"); 
      }
    }
  };

  return (
    <>
    <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    <div style={{ minHeight: "100vh" }} className="w-100 bg-primary">
      <div className="bg-primary w-100"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          marginTop: "80px"
        }}
      >
        {/* ✅ Logout Button */}
        <Button
          variant="contained"
          color="error"
          onClick={handleLogout}
          style={{
            position: "absolute",
            top: "10px",
            right: "20px",
            padding: "6px 12px",
          }}
        >
          Logout
        </Button>

        {userDetails.fullName ? (
          <div
            style={{
              width: "500px",
              maxWidth: "90%",
              padding: "15px",
              borderRadius: "10px",
              background: "white",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <label>
                <input type="file" style={{ display: "none" }} onChange={handleImageChange} />
                <img
                  src={preview || `${SERVER_URL}/uploads/${existingImg}` || img2}
                  onError={(e) => (e.target.src = img2)}
                  alt="User profile"
                  style={{
                    width: "200px",
                    height: "200px",
                    borderRadius: "50%",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                />
              </label>

              <div style={{ flex: 1 }}>
                <TextField name="fullName" value={userDetails.fullName} onChange={handleChange} fullWidth variant="outlined" size="small" sx={{ marginBottom: "6px" }} placeholder="Full Name" />
                <TextField name="email" value={userDetails.email} fullWidth variant="outlined" size="small" sx={{ marginBottom: "6px" }} disabled />
                <TextField name="phone" value={userDetails.phone} onChange={handleChange} fullWidth variant="outlined" size="small" sx={{ marginBottom: "6px" }} />
                <TextField name="address" value={userDetails.address} onChange={handleChange} fullWidth variant="outlined" size="small" sx={{ marginBottom: "6px" }} />
              </div>
            </div>

            <Button variant="contained" color="primary" onClick={handleUpdateProfile} style={{ width: "100%", marginTop: "8px", padding: "6px 0" }}>
              Update Profile
            </Button>
          </div>
        ) : (
          <h5 style={{ textAlign: "center", color: "#555" }}>Loading...</h5>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
          <div style={{ width: "350px", padding: "15px", borderRadius: "10px", backgroundColor:'#28231d', boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)", textAlign: "center" }}>
          <h4 className="text-warning fw-bold">
  Total Volunteer Stars: <span>{totalPoints}</span>
</h4>
          <h4 className="text-success fw-bold">
  Completed Works: <span>{workList.filter(work => work.workId?.workStatus === "completed").length}</span>
</h4>
          </div>
        </div>
        <center>
          <Link to="/work">
            <button style={{ background: "#ffc107", border: "none", padding: "6px 12px", borderRadius: "5px", cursor: "pointer", fontSize: "14px", marginTop: "70px" }}>
              Go to Work
            </button>
          </Link>
        </center>
      {/* ✅ Registered Works & Volunteer Awards Box */}
     {/* ✅ Registered Works & Volunteer Awards Box */}
<div className="container w-75 bg-light p-4 mt-5 border rounded">
  <h3 className="text-center mb-3">Accepted Works</h3>
  
  
  {workList.length === 0 ? (
  <p className="text-center text-muted">No accepted works yet.</p>
) : (
  workList
  .filter(work => work.workId).map((work, index) => (
    <Card key={index} className="mb-3">
      <CardContent>
        <h5>{work.workId?.workName || "No Name"} - {work.workId?.workPlace || "No Place"}</h5>
        <p>Type: {work.workId?.workType || "N/A"}</p>
        <p>Status: <strong className="text-success">Accepted</strong></p>
        <p>Work Status: <strong className={work.workId?.workStatus === "completed" ? "text-success" : "text-danger"}>
  {work.workId?.workStatus || "N/A"}
</strong></p>
        {work.status === "Completed" && (
          <p className="text-warning">⭐ Volunteer Stars: <strong>{work.volunteerStars}</strong></p>
        )}
          <p>Points Earned: <strong>{work.points || 0}</strong></p>
      </CardContent>
    </Card>
  ))
)}

</div>

      
    </div>
    </>
  );
}

export default Dashboard;
