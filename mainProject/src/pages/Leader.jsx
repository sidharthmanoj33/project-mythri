import React, { useState, useEffect } from "react";
import { Carousel } from "react-bootstrap"; //
import img2 from "../assets/profilemp.jpg";
import { addExperienceAPI, deleteExperienceAPI, getExperienceAPI, getLeaderboardAPI } from "../Components/services/allApi"; // Import the API function
import { ToastContainer, toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css'; 
import SERVER_URL from "../Components/services/server_url";
function Leader() {
  const [experience, setExperience] = useState(""); 
  const [sharedExperiences, setSharedExperiences] = useState([]); 
  const [error, setError] = useState(""); 
  const [topVolunteers, setTopVolunteers] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await getLeaderboardAPI();
        console.log("Full API Response:", response);
  
        // Ensure the response contains valid data
        if (response && response.data && response.data.topVolunteers) {
          setTopVolunteers(response.data.topVolunteers);
          console.log("Updated Top Volunteers State:", response.data.topVolunteers);
        } else {
          console.warn("No top volunteers found in response:", response);
        }
  
      } catch (error) {
        console.error("Error fetching leaderboard data:", error);
      }
    };
  
    fetchLeaderboard();
  }, []);
  
  
  
  
  useEffect(() => {
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 500);
  }, [sharedExperiences]);
  
  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const userToken = sessionStorage.getItem("token"); 
        if (!userToken) {
          alert("You are not authenticated. Please log in.");
          return;
        }

        const response = await getExperienceAPI({ Authorization:` Bearer ${userToken}` });
        console.log(response);

        setSharedExperiences(response.data.communityExperiences); 
      } catch (error) {
        setError("Failed to load experiences. Please try again.");
        console.error("Error fetching experiences:", error);
      }
    };

    fetchExperiences();
  }, []);

  const handleExperienceChange = (event) => {
    setExperience(event.target.value); 
  };

  const handleSubmitExperience = async () => {
    if (!experience.trim()) {
      alert("Please share your experience!");
      return;
    }
  
    try {
      const userToken = sessionStorage.getItem("token");
      if (!userToken) {
        alert("You are not authenticated. Please log in.");
        return;
      }
  
      const response = await addExperienceAPI({ content: experience }, { Authorization: `Bearer ${userToken}` });
      console.log(response);
  
      alert("Experience shared successfully!");
      setExperience("");
      
      // Update the list immediately
      setSharedExperiences((prevExperiences) => [...prevExperiences, response.data]);
  
      // Force UI update
      setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 200);
  
    } catch (error) {
      console.error("Error submitting experience:", error);
      alert("Something went wrong while submitting your experience. Please try again.");
    }
  };
  

  const handleDeleteExperience = async (experienceId) => {
    try {
      const userToken = sessionStorage.getItem("token");
      if (!userToken) {
        alert("You are not authenticated. Please log in.");
        return;
      }

      
      const response = await deleteExperienceAPI(experienceId, { Authorization: `Bearer ${userToken}` });
      console.log(response);

     
      setSharedExperiences(sharedExperiences.filter(exp => exp._id !== experienceId));

      
      toast.success("Experience deleted successfully!"); // Success toast
    } catch (error) {
      console.error("Error deleting experience:", error);
      alert("Something went wrong while deleting the experience. Please try again.");
    }
  };

 
  const isAdmin = sessionStorage.getItem("isAdmin") === "true"; 

  return (
    <div className="bg-primary min-h-screen d-flex flex-column text-light">
      <div className="d-flex justify-content-between container mt-5">
        <div>
          <h1 style={{ marginTop: "80px" }} className="text-4xl fw-bold mb-6">
            Community for <br /> you to grow
          </h1>
          <hr
            style={{
              width: "50%",
              height: "4px",
              backgroundColor: "#ff4c29",
              border: "none",
            }}
          />
          <h2 className="fw-bold">
            Find. <span className="text-warning">Connect.</span> <br />
            <span className="text-danger">Share</span>
            <span className="text-success">.Experience</span>
          </h2>
        </div>

        {/* Leaderboard Carousel */}
        <div style={{ width: "400px", marginTop: "50px" }} className="container d-flex flex-column gap-4">
          <div className="p-4 rounded-lg shadow-lg">
            <h3 className="text-center text-light fw-bold">~Community Heroes~</h3>

            <Carousel indicators={false} controls={true} interval={2000}>
              {topVolunteers.length > 0 ? (
                topVolunteers.map((volunteer, index) => (
                  <Carousel.Item key={volunteer._id}>
                    <div
                      style={{ height: "120px" }}
                      className="d-flex text-light p-2 rounded-lg shadow-lg align-items-center gap-4 position-relative"
                    >
                      <span
                        className="position-absolute top-0 end-0 text-light px-2 py-1 rounded-pill fw-bold"
                        style={{
                          backgroundColor: index === 0 ? "gold" : index === 1 ? "silver" : "#CD7F32",
                        }}
                      >
                        {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                      </span>
                      <img
  src={volunteer.profilePhoto ? `${SERVER_URL}/uploads/${volunteer.profilePhoto}` : img2}
  onError={(e) => (e.target.src = img2)} // 🔥 If image fails to load, use default
  alt={volunteer.name}
  style={{
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    border: `3px solid ${index === 0 ? "gold" : index === 1 ? "silver" : "#CD7F32"}`,
  }}
  className="rounded-circle"
/>

                      <div>
                        <h5 className="fw-bold text-light">{volunteer.firstName}</h5>
                        <p className="mb-0">⭐ Total Points: {volunteer.totalPoints}</p>
                        <p className="mb-0">✅ Completed Work: {volunteer.completedWorkCount}</p>
                      </div>
                    </div>
                  </Carousel.Item>
                ))
              ) : (
                <Carousel.Item>
                  <div className="text-center text-light p-4">No top volunteers yet.</div>
                </Carousel.Item>
              )}
            </Carousel>
          </div>
        </div>
      </div>
      
      <ToastContainer />
 
      {/* Shared Experiences Section */}
      <div key={sharedExperiences.length}  style={{ marginTop: '50px', backgroundColor: '#0c0908', minHeight: "auto", height: "100%" }} className="container">

        {error && <p className="text-danger">{error}</p>} {/* Display error if fetching experiences failed */}

        {/* Render each experience dynamically */}
        {sharedExperiences.length > 0 ? (
          sharedExperiences.map((exp, index) => (
            <div
            key={exp._id}

              className="text-light p-4 rounded-lg shadow-lg my-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              <h2 className="text-xl font-semibold">{exp.firstName}</h2>
              <p>{exp.content}</p>
           
              {isAdmin && (
                <button
                  className="btn btn-light mt-2"
                  onClick={() => handleDeleteExperience(exp._id)}
                >
                  <i className="fa-solid fa-trash" style={{ color: "#d3210d" }}></i>
                </button>
              )}
            </div>
          ))
        ) : (
          <p>No experiences shared yet.</p>
        )}

     
        <div  className="bg-white text-black p-4 rounded-lg shadow-lg my-4 w-100 w-md-50">
          <textarea
            className="w-100 h-100 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Share your experience..."
            value={experience}
            onChange={handleExperienceChange} // Track the input field's value
          ></textarea>
          <button className="btn btn-primary mt-3" onClick={handleSubmitExperience}>
            Submit
          </button>
        </div>
      </div>
      </div>

  );
}

export default Leader;