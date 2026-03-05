
import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spinner } from "react-bootstrap";
import { getloggedUser} from "../api/userAPI";
import { toast } from "react-toastify";
import "./profile.css";
import { GrEdit } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import { IoArrowBackOutline } from "react-icons/io5";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate()
  const fetchProfile = async () => {
    try {
      const res = await getloggedUser();
      setUser(res.data.user);
    } catch (error) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
          <div className="profile-loader">
            <Spinner animation="border" />
          </div>
        );
      }

  return (
    <div className="profilediv row h-auto w-100" >
      <Row className="justify-content-center mt-5 text-light" style={{ height: "600px" }}>
        <Col md={6} lg={5}>
          <Card className="profile-card shadow p-4 text-light" style={{ background: "#EBF2F2" }}>
            <Card.Body>

              <div className="profile-header">
                <span className="" style={{ right: "30px", position: "absolute", cursor: "pointer" }} onClick={() => { navigate(`/editprofile`) }}> <GrEdit size={30} /></span>
                <div className="avatar">
                  {/* {user.name.charAt(0).toUpperCase()} */}
                  <img src={user?.imagePath} alt={user?.name} width={100} height={100} style={{ borderRadius: "30px" }} />

                </div>

                <h4>{user?.name} ({user?.role})</h4>
                <p className="text-muted" style={{color:"#3f4245"}}>{user?.email}</p>
              </div>

              <hr />

              <div className="profile-info">
                <div className="info-row">
                  <span style={{color:"#3f4245"}}> User ID</span>
                  <strong>  { user?._id}</strong>
                </div>

                <div className="info-row">
                  <span style={{color:"#3f4245"}}>Contact Number</span>
                  <strong>{user?.contactNumber || "N/A"}</strong>
                </div>

                <div className="info-row">
                  <span style={{color:"#3f4245"}}>Address</span>
                  <strong>{user?.address || "N/A"}</strong>
                </div>
              </div>
              <div className="p-4">
                <span style={{ right: "30px", position: "absolute", cursor: "pointer" , color:"white"}} className="btn" onClick={() => { navigate(`/dashboard`) }}> <IoArrowBackOutline size={30} />Back</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;
