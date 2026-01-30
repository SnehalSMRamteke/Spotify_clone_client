import React, { useEffect, useState } from 'react'
import { getloggedUser, updateUser } from '../api/userAPI';
import { Button, Form, Modal } from 'react-bootstrap';
import { TbCameraPlus } from 'react-icons/tb';
import { toast } from 'react-toastify';
import './createplaylist.css'
import { useNavigate } from 'react-router-dom';


const EditProfile = () => {

   const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [role, setRole] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [id, setId] = useState(null);
  const [preview, setPreview] = useState("");

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true)

   const navigate = useNavigate()

  const fetchUsers = async () => {
    try {

      const res = await getloggedUser();
      console.log("USERS  👉", res.data.user);

     // console.log("USERS  👉", res.data.user.imagePath);
     // console.log("USERS  👉", res.data.user._doc);
      setUsersList(res.data.user || []);
      handleShow(res.data.user)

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
  
                if (imageFile) {
                  formData.append("imagePath", imageFile);
                }
  
                const res = await updateUser(id, formData);
  
                //const res = await updateDoctor(id, { specialist, fees, name,email , address , contactNumber , imagePath ,userID});
                  console.log("update  ----",res.data)
                  if (res.data.success) {
                      toast.success("User detail updated successfully");
    
                      setShow(false);
                      fetchUsers();
                      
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
        setShow(true);
  
      console.log("modal", user.name, user.email ,user._id) ;
    }



  useEffect(() => {
    fetchUsers();
  }, []);


  return (
     <div className='container-fluid vh-100 containdivedit text-light'>
          <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} className='text-light modalshow' >
              <div className="modaledit" style={{borderRadius:"20px"}}>
                  <Modal.Header closeButton>
                    <Modal.Title className='text-light'>Edit User details</Modal.Title>
                  </Modal.Header>
                  <Modal.Body className='text-light'>
                      <Form  onSubmit={handleEditSubmit}  >

                      <div  style={{ justifySelf:"center" ,position:"relative"}}>
                        
                            <img src={preview || imagePath} alt="profile" className="rounded-circle border"
                            width="200" height="200" style={{ objectFit: "cover" }}  />
                            {/* Hidden File Input */}
                            <Form.Control type="file" name="imagePath" accept="image/*" className="d-none" id="profileImageUpload"
                             onChange={handleImageChange}/>
                        
                            {/* Camera Icon */}
                            <label htmlFor="profileImageUpload">
                              <TbCameraPlus size={35} className="bg-white text-dark rounded-circle p-1 shadow"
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
          
                    <div style={{justifySelf:'end'}} className=''>
                      <Button variant="secondary" onClick={() => {navigate(`/dashboard`) }}>
                          Cancel
                      </Button>
                      <Button variant="primary" className="ms-2" type='submit'>Submit</Button>
                    </div>
                    </Form>
                  </Modal.Body>
                   </div>
                </Modal>
               
              </div>
  )
}

export default EditProfile