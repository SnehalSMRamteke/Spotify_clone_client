
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { TbCameraPlus } from "react-icons/tb";
//import { PlaysList } from "../api/playlistAPI";
//import './createplaylist.css'
import { updateUser, userList } from "../api/userAPI";

const AllUsers = () => {
  
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [role, setRole] = useState("");
  const [member, setMember] = useState("");

  const [imagePath, setImagePath] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [id, setId] = useState(null);
  const [preview, setPreview] = useState("");
  const [playlists, setPlaylists] = useState([]);
  const [users, setUsers] = useState([]);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

  const fetchUser = async () => {
    try {

      const res = await userList();
       
      console.log("userlist  👉", res.data.usersAll);

      // console.log("USERS  👉", res.data.usersAll.imagePath);
      // console.log("USERS  👉", res.data.usersAll._doc);
      setUsers(res.data.usersAll || []);
      

    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };


  const handleEditSubmit = async (e) => {
              e.preventDefault();
              try {
  
                const formData = new FormData();
                formData.append("id", id);
                formData.append("name", name);
                formData.append("email", email);
                formData.append("address", address);
                formData.append("contactNumber", contactNumber);
                formData.append("role", role);
                formData.append("member", member);
  
                if (imageFile) {
                  formData.append("imagePath", imageFile);
                }
  
                const res = await updateUser(id, formData);
  
                //const res = await updateDoctor(id, { specialist, fees, name,email , address , contactNumber , imagePath ,userID});
                  console.log("update  ----",res.data)
                  if (res.data.success) {
                      toast.success("User detail updated successfully");
    
                      setShow(false);
                      fetchUser();
                      
                  } else {
                    toast.error(res.data.msg);
                    setShow(false);
                  }
              } catch (error) {
                  console.log(error)
                  toast.error("Failed to update Doctors details");
                  setShow(false);
              } 
    }
  
  const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
      }
    };

  const handleShow = (user) => {
  
        setId(user._id);
        setName(user.name);
        setEmail(user.email);
        setAddress(user.address);
        setContactNumber(user.contactNumber)
        setImagePath(user.imagePath)
        setRole(user.role);
        setMember(user.member);
        setShow(true);
  
      console.log("modal", user.name, user.email ,user._id) ;
    }

    const deleteUser = async (userId) => {
      try {
          const res = await userDelete(userId);
          console.log(">>>", res.data);
          toast.success( res.data.msg)
          fetchUser();
        
      } catch (error) {
          console.log("error ", error);
      }
    }

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) return <p>Loading users list...</p>;

  return (

    <>
    <div className="card shadow mt-5 mx-4 tablediv text-light">
      <div className="card-header">
        <h4 className=" fw-bold ">Users List</h4>
      </div>

      <div className="card-body text-light">
        {users.length === 0 ? (
          <p className="text-center text-light">No Users found</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th colSpan={2}>User name</th>
                <th>Email id</th>
                <th>Contact no.</th>
                <th>Address</th>
                <th>Member status</th>
                <th colSpan={2}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((a, index) => (
                <tr key={a._id}>
                  <td>{index + 1}.</td>
                  <td> <img src={a.imagePath} alt={a.name} width="80px" style={{borderRadius:"20px"}}/> </td>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{a.contactNumber}</td>
                  <td>{a.address}</td>
                  <td>{a.member}</td>

                  <td><Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23}/> </Button></td>
                  <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteUser(a._id)} size={23}/> </Button></td>
                                
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>


        <div>
          <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}  >
            <div className="modalplayeditdiv text-light">
                  <Modal.Header closeButton>
                    <Modal.Title>Edit User details</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                      <Form  onSubmit={handleEditSubmit}>

                      <div  style={{ justifySelf:"center" ,position:"relative"}}>
                        
                            <img src={preview || imagePath} alt="profile" className="rounded-circle border"
                            width="200" height="200" style={{ objectFit: "cover" }}  />
                            {/* Hidden File Input */}
                            <Form.Control type="file" name="imagePath" accept="image/*" className="d-none" id="profileImageUpload"
                             onChange={handleImageChange}/>
                        
                            {/* Camera Icon */}
                            <label htmlFor="profileImageUpload">
                              <TbCameraPlus size={35} className="bg-white rounded-circle p-1 shadow text-dark"
                                style={{ position: "absolute", bottom: "10px", right: "10px", cursor: "pointer",  }} />
                            </label>
                      </div>
                    
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>User Name </Form.Label>
                         <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)}  placeholder="Name" autoFocus />
                      </Form.Group>
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Email address</Form.Label>
                         <Form.Control type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="abc@gmail.com" autoFocus disabled />
                      </Form.Group>
          
                       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Address</Form.Label>
                         <Form.Control type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123,city" autoFocus  />
                        </Form.Group>
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Contact No.</Form.Label>
                         <Form.Control type="text" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} placeholder="+91" autoFocus />
                      </Form.Group>
          
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Role</Form.Label>
                         <Form.Control type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="User" autoFocus disabled />
                      </Form.Group>
                       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>MemberShip</Form.Label>
                         <Form.Control type="text" value={member} onChange={(e) => setMember(e.target.value)} placeholder="No" autoFocus  />
                      </Form.Group>
          
                    <div style={{justifySelf:'end'}} className=''>
                      <Button variant="secondary" onClick={handleClose}>
                          Cancel
                      </Button>
                      <Button variant="primary" className="ms-2" type='submit'>Submit</Button>
                    </div>
                    </Form>
                  </Modal.Body>
                  </div>
                </Modal>
              </div>
          
    </>
  );
};

export default AllUsers;
