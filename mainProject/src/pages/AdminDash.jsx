import { useState, useEffect } from "react";
import { Card, Button, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { addWorkAPI, getWorksAPI, getRegisteredUsersForWorkAPI, updateRegistrationStatusAPI, updateWorkStatusAPI, assignPointsAPI } from "../Components/services/allApi";
import { toast, ToastContainer } from 'react-toastify';

export default function AdminDashboard() {
  const [workList, setWorkList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [newWork, setNewWork] = useState({ workName: "", workPlace: "", workType: "skilled" });
  const navigate = useNavigate();

  const handleUpdateStatus = async (registrationId, newStatus) => {
    console.log("📌 Debug: Received registrationId =", registrationId, "newStatus =", newStatus);
    if (!registrationId) {
      console.error("❌ Error: Registration ID is undefined!");
      alert("Registration ID is missing. Unable to update status.");
      return;
    }

    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        alert("Unauthorized! Please log in again.");
        navigate("/login");
        return;
      }

      const reqHeader = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const reqBody = { status: newStatus };

      console.log("📤 Sending Request:", registrationId, reqBody);
      await updateRegistrationStatusAPI(registrationId, reqBody, reqHeader);

      toast.success(`Registration ${newStatus} successfully!`, { position: "top-right" });

      // Update the workList state without refetching the entire list
      setWorkList((prevWorks) =>
        prevWorks.map((work) => ({
          ...work,
          registeredUsers: work.registeredUsers.map((user) => 
            user._id === registrationId ? { ...user, status: newStatus } : user
          )
        }))
      );
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update registration status.", { position: "top-right" });
    }
  };

  const handleUpdateWorkStatus = async (workId, newStatus) => {
    console.log("\uD83D\uDCCC Debug: Received workId =", workId, "newStatus =", newStatus);
  
    if (!workId) {
      console.error("\u274C Error: Work ID is undefined!");
      toast.error("Work ID is missing. Unable to update work status.");
      return;
    }
  
    if (!workList || workList.length === 0) {
      console.error("\u274C Error: workList is empty or not loaded yet!");
      toast.error("Work data is still loading. Try again in a moment.");
      return;
    }
  
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        toast.error("Unauthorized! Please log in again.");
        navigate("/login");
        return;
      }
  
      const reqHeader = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
  
      let reqBody = {
        workStatus: newStatus,
        usersPoints: {},
      };
  
      if (newStatus === "completed") {
        // ✅ Find workItem safely
        const workItem = workList.find((work) => work._id === workId);
        if (!workItem) {
          console.error("\u274C Error: Work not found in state!");
          toast.error("Work data is missing. Try refreshing the page.");
          return;
        }
        console.log("\u2705 Found Work Item:", workItem);
        
        // ✅ Extract accepted users from registeredUsers
        const acceptedUsers = workItem.registeredUsers?.filter(user => user.status === "accepted") || [];
        console.log("\u2705 Filtered Accepted Users:", acceptedUsers);
  
        if (!Array.isArray(acceptedUsers) || acceptedUsers.length === 0) {
          console.warn("⚠️ Warning: No accepted users found!");
        }
  
        reqBody.usersPoints = acceptedUsers.map((user) => ({
          userId: user?._id?.toString(),
          points: user?.assignedPoints || 0,
        }));
      }
  
      console.log("\uD83D\uDC64 Final Users Points Payload:", reqBody.usersPoints);
      console.log("\uD83D\uDCE4 Sending Request:", JSON.stringify(reqBody, null, 2));
  
      const response = await updateWorkStatusAPI(workId, reqBody, reqHeader);
  
      if (response?.status === 200) {
        toast.success(`Work status updated to ${newStatus} successfully!`, { position: "top-right" });
  
        // ✅ Ensure the state is updated correctly
        setWorkList((prevWorks) =>
          prevWorks.map((work) =>
            work._id === workId ? { ...work, workStatus: newStatus } : work
          )
        );
  
        console.log("\u2705 Updated Work List:", workList);
      } else {
        throw new Error("Unexpected API response");
      }
    } catch (error) {
      console.error("\u274C Error updating work status:", error.response?.data || error.message);
      toast.error("Failed to update work status.", { position: "top-right" });
    }
};

  
  
  
  
  

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Unauthorized! Please log in.");
      navigate("/login");
    } else {
      fetchWorks();
    }
  }, [navigate]);

  const fetchWorks = async () => {
    setLoading(true);
    try {
      const response = await getWorksAPI();
      console.log("📌 API Response:", response.data); // Log fetched work data
      const works = response.data;
  
      // Fetch registered users for each work
      const worksWithUsers = await Promise.all(
        works.map(async (work) => {
          const userResponse = await getRegisteredUsersForWorkAPI(work._id);
          console.log("📌 Registered Users for Work:", work._id, userResponse.data); // Debugging
          return { ...work, registeredUsers: userResponse.data };
        })
      );
  
      console.log("📌 Final Work List:", worksWithUsers); // Final data before setting state
      setWorkList(worksWithUsers); // Set state with new work list
    } catch (error) {
      console.error("❌ Error fetching works:", error);
    } finally {
      setLoading(false);
    }
  };
  

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };
  const handleAssignPoints = async (registrationId, points) => {
    console.log("📌 Debug: Assigning points to", registrationId, "Points:", points);
    
    if (!registrationId) {
      alert("Registration ID is missing!");
      return;
    }
  
    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Unauthorized! Please log in again.");
      navigate("/login");
      return;
    }
  
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
  
      const reqBody = { points };
  
      await assignPointsAPI(registrationId, reqBody, reqHeader);
  
      toast.success("Points assigned successfully!", { position: "top-right" });
  
      // Update the state immediately
      setWorkList((prevWorks) =>
        prevWorks.map((work) => ({
          ...work,
          registeredUsers: work.registeredUsers.map((user) =>
            user._id === registrationId ? { ...user, points } : user
          ),
        }))
      );
    } catch (error) {
      console.error("❌ Error Assigning Points:", error);
      toast.error("Failed to assign points.", { position: "top-right" });
    }
  };
  
  const addWork = async () => {
    if (!newWork.workName || !newWork.workPlace) {
      alert("Please enter all fields");
      return;
    }

    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Unauthorized! Please log in again.");
      navigate("/login");
      return;
    }

    try {
      const reqHeaders = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await addWorkAPI(newWork, reqHeaders);

      if (response?.status === 201) {
        alert("Work added successfully!");
        setNewWork({ workName: "", workPlace: "", workType: "skilled" });
        fetchWorks(); // Refresh work list after adding new work
      } else {
        alert("Failed to add work. Try again.");
      }
    } catch (error) {
      console.error("Error adding work:", error);
      alert("Error adding work. Please try again.");
    }
  };
  const filteredWorks = workList.filter(work => 
    filter === "all" || work.workStatus === filter
  );
  return (
    <div style={{ minHeight: "100vh" }} className="p-6 bg-primary">
      <div className="d-flex justify-content-end">
        <Button style={{ marginTop: "80px" }} variant="danger" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <h1 className="text-2xl font-bold mb-4 text-light">Admin Dashboard</h1>
      <h2 className="text-light ms-5">Hi <span className="text-warning">admin...</span></h2>

      <div style={{ marginBottom: "100px" }} className="container w-50 border p-4 bg-light">
        <input type="text" placeholder="Work Name" value={newWork.workName} onChange={(e) => setNewWork({ ...newWork, workName: e.target.value })} className="form-control my-2" />
        <input type="text" placeholder="Place" value={newWork.workPlace} onChange={(e) => setNewWork({ ...newWork, workPlace: e.target.value })} className="form-control my-2" />
        <select className="form-control my-2" value={newWork.workType} onChange={(e) => setNewWork({ ...newWork, workType: e.target.value })}>
          <option value="skilled">Skilled</option>
          <option value="unskilled">Unskilled</option>
        </select>
        <Button className="w-100" onClick={addWork}>Add Work</Button>
      </div>

      <center>
        <Button variant="warning" onClick={() => navigate("/work")}>Go to Work Page</Button>
      </center>
    
      <div className="container mt-5">
        <h2 className="text-light">Work & Registered Users</h2>
        <div className="text-center my-3">
        <Button variant="info" className="me-2" onClick={() => setFilter("all")}>All Works</Button>
        <Button variant="success" className="me-2" onClick={() => setFilter("completed")}>Completed Works</Button>
        <Button variant="warning" onClick={() => setFilter("ongoing")}>Ongoing Works</Button>
      </div>
      {loading ? (
          <div className="text-center text-light">
            <Spinner animation="border" />
            <p>Loading works...</p>
          </div>
        ) : filteredWorks.length === 0 ? (
          <p className="text-light">No work available.</p>
        ) : (
          filteredWorks.map((work) => (
            <Card key={work._id} className="mb-4">
            <Card.Body>
              <Card.Title className="fw-bold">{work.workName}</Card.Title>
              <Card.Text><strong>Place:</strong> {work.workPlace}</Card.Text>
              <Card.Text><strong>Type:</strong> {work.workType}</Card.Text>
          
              <h5 className="mt-3">Registered Users:</h5>
              {work.registeredUsers?.map((user) => (
                <div key={user._id} className="mt-2 d-flex justify-content-between align-items-center">
                  <div className="d-flex justify-content-between w-100">
                    <div>
                      <strong>{user.userName}</strong>
                      {work.workType === "skilled" && user.experience && (
                        <span className="text-muted"> - {user.experience} years of experience</span>
                      )}
                    </div>
          
                    {/* Show Accept/Reject for pending users */}
                    {user.status === "pending" ? (
                      <div>
                        <Button
                          variant="success"
                          size="sm"
                          className="me-2"
                          onClick={() => handleUpdateStatus(user._id, "accepted")}
                        >
                          Accept
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() =>handle(user._id, "rejected")}
                        >
                          Reject
                        </Button>
                      </div>
                    ) : work.workStatus === "completed" && user.status === "accepted" ? (
                      // Show Assign Points input only if work is completed & user is accepted
                      !user.points ? (
                        <div className="d-flex align-items-center">
                          <input
                            type="number"
                            placeholder="Enter points"
                            className="form-control d-inline-block"
                            style={{ width: "120px" }}
                            value={user.newPoints || ""}
                            onChange={(e) => {
                              const value = e.target.value ? parseInt(e.target.value, 10) : "";
                              if (value >= 0 || value === "") {
                                setWorkList((prevWorks) =>
                                  prevWorks.map((w) =>
                                    w._id === work._id
                                      ? {
                                          ...w,
                                          registeredUsers: w.registeredUsers.map((u) =>
                                            u._id === user._id ? { ...u, newPoints: value } : u
                                          ),
                                        }
                                      : w
                                  )
                                );
                              }
                            }}
                          />
                          <Button
                            variant="info"
                            size="sm"
                            className="ms-2"
                            onClick={() => handleAssignPoints(user._id, user.newPoints || 0)}
                          >
                            Assign Points
                          </Button>
                        </div>
                      ) : (
                        <div className="ms-3">
                          <strong>Assigned Points: </strong> {user.points}
                        </div>
                      )
                    ) : null}
                  </div>
                </div>
              ))}
          
              <div className="mt-3">
                <Button
                  variant="primary"
                  onClick={() => handleUpdateWorkStatus(work._id, "completed")}
                  disabled={work.workStatus === "completed"}
                >
                  Mark as Completed
                </Button>
                <Button
                  variant="secondary"
                  className="ms-2"
                  onClick={() => handleUpdateWorkStatus(work._id, "ongoing")}
                  disabled={work.workStatus === "ongoing"}
                >
                  Mark as Ongoing
                </Button>
              </div>
            </Card.Body>
          </Card>
          
          
          ))
        )}
      </div>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover />
    </div>
  );
}
