
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
//import { doctorList, updateUser, userDelete, userList } from "../api/userAPI";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit, FaRegHeart } from "react-icons/fa";
import { RiDeleteBin5Line, RiPlayListAddLine } from "react-icons/ri";
import { TbCameraPlus } from "react-icons/tb";
import { AddplaylistUser, favourites, SongsList } from "../api/songAPI";
import './createplaylist.css'
import { useMemo } from "react";
import { BiAddToQueue } from "react-icons/bi";
import { PlaysList, PlaysListUser } from "../api/playlistAPI";

const UserPlaylist = () => {
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [showplaymodal, setShowPlaymodal] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [role, setRole] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [id, setId] = useState(null);
  const [preview, setPreview] = useState("");
  const [songsList, setSongsList] = useState([]);
  const [playUserList, setPlayUserList] = useState([]);
  const [songid, setSongId] = useState(null);
  const [selectedPlaylist, setSelectedPlaylist] = useState("");
  const [playlistId, setPlaylistId] = useState("");


  //const [songs, setSongs] = useState([]);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

  const handleClosePlaymodal = () => setShowPlaymodal(false);
  // const handleClosePlaymodal = () => setShowPlaymodal(true);

  const fetchSongs = async () => {
    try {

      const res = await SongsList();
      console.log("SONGS  👉", res.data.Allsongs);
      setSongsList(res.data.Allsongs || []);

    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  //🎵 remove duplicates
  const uniqueSongs = [
    ...new Map(songsList.map(songn => [songn.song, songn])).values()
  ];

  const addFavourite = async (songId) => {
  try {
    //const res = await axios.post("/api/favourites/add", { songId });
    const res = await favourites(songId);
    console.log(res.data)
    if (res.data.success) {

    toast.success("Added to favourites ❤️");
    }else{

    toast.error("Already in favourites");
    }
  } catch (err) {

    toast.error("Already favourite");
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
                
                    console.log("update  ----",res.data)
                  if (res.data.success) {
                      toast.success("User detail updated successfully");
    
                      setShow(false);
                      fetchSongs();
                      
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
  
    const handleSubmitPlaymodal = async (e) => {
      e.preventDefault();
      try {

        const payload = {
          playlistId: playlistId,
          songId: songid,
        };

        const res = await AddplaylistUser(payload);
        
            console.log("update  ----",res.data)
          if (res.data.success) {
              toast.success("Playlist added successfully");
              setShowPlaymodal(false);
              fetchSongs();
              
          } else {
            toast.error(res.data.msg);
            setShowPlaymodal(false);
          }
      } catch (error) {
          console.log(error)
          toast.error("Failed to add playlist");
          setShowPlaymodal(false);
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

    const deleteUser = async (userId) => {
      try {
          const res = await userDelete(userId);
          console.log(">>>", res.data);
          toast.success( res.data.msg)
          fetchSongs();
        
      } catch (error) {
          console.log("error ", error);
      }
    }

    const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  }


  const addToPlaylist = async (songId) => {
    try {
      
      setSongId(songId);
     const res = await PlaysListUser();
     console.log(" 🎼 ",res.data)
     console.log(" 🎼 ",res.data.Allplays)
     setPlayUserList(res.data.Allplays || []);
     setShowPlaymodal(true);
      if (res.data.success) {
  
    //  toast.success("Added to favourites ❤️");
      }else{
  
     // toast.error("Already in favourites");
      }
    } catch (err) {
  
      toast.error("Already favourite");
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  if (loading) return <p>Loading songs list...</p>;

  return (

    <>
    <div className="card  mt-5 mx-4 tabledivsongmain text-light">
      <div className="card-header">
        <h4 className=" fw-bold ">Songs List</h4>
      </div>

      <div className="card-body tabledivsong" >
        {songsList.length === 0 ? (
          <p className="text-center">No Users found</p>
        ) : (
          <table className="table table-bordered table-hover text-center m-0" style={{borderRadius:"25px !important"}} >
            <thead className="table-primary">
              <tr>
                <th>#</th>
                {/* <th>Created by</th> */}
                {/* <th>Playlist </th> */}
                <th>Song name</th>
                <th colSpan={2} >Artist name</th>
                <th className="w-auto">Audio/Song</th>
                <th>Add</th>
              </tr>
            </thead>
{/* 
audiofile: "1769191281767.mp3"
createdAt: "2026-01-23T18:01:22.118Z"
createdBy: 
    email: "admin@gmail.com"
    name: "Admin"
    _id: "6973b6d94dba480b833471e5"
    [[Prototype]]: Object
playlistId: 
    playlist: "Trending Songs 2025"
    _id: "6973b7544dba480b833471f6"
    [[Prototype]]: Object
song: "Fa9la"
updatedAt: "2026-01-23T18:01:22.118Z"
userID: "6973b6d94dba480b833471e5"
__v: 0
_id: "6973b7724dba480b833471fe"
 */}

            <tbody>
              {uniqueSongs.map((a, index) => (
                <tr key={a._id}>
                  <td>{index + 1}.</td>
                  {/* <td>{a.createdBy.name}</td> */}
                  {/* <td>{a.playlistId.playlist}</td> */}
                  <td>{a.song}</td>
                  <td>{a.artist}</td>
                  <td><FaRegHeart size={25} color="red" style={{cursor:"pointer"}} onClick={() => addFavourite(a._id)} /></td>
                  {/* http://localhost:7005/uploads/1769191281767.mp3 */}
                  <td><audio controls className="" >
                        <source src={a.audiofile} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                  </td>
                  <td><BiAddToQueue size={25}  style={{cursor:"pointer"}} onClick={() => addToPlaylist(a._id)} /></td>
                  
                  {/* <td><Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23}/> </Button></td>

                  <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteUser(a._id)} size={23}/> </Button></td>
                                 */}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>


        <div>
          <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}  >
          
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
                              <TbCameraPlus size={35} className="bg-white rounded-circle p-1 shadow"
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
                      <Button variant="secondary" onClick={handleClose}>
                          Cancel
                      </Button>
                      <Button variant="primary" className="ms-2" type='submit'>Submit</Button>
                    </div>
                    </Form>
                  </Modal.Body>
                </Modal>
              </div>
          



              <div>
          <Modal show={showplaymodal} onHide={handleClosePlaymodal} backdrop="static"  keyboard={false}  >
              <div className=" playlistdiv">
                  <Modal.Header closeButton>
                    <Modal.Title className="text-light">User Playlist</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                      <Form  onSubmit={handleSubmitPlaymodal} className="text-light">

                      {/* <div  style={{ justifySelf:"center" ,position:"relative"}}>
                        
                            <img src={preview || imagePath} alt="profile" className="rounded-circle border"
                            width="200" height="200" style={{ objectFit: "cover" }}  />
                            {/* Hidden File Input /}
                            <Form.Control type="file" name="imagePath" accept="image/*" className="d-none" id="profileImageUpload"
                             onChange={handleImageChange}/>
                        
                            {/* Camera Icon /}
                            <label htmlFor="profileImageUpload">
                              <TbCameraPlus size={35} className="bg-white rounded-circle p-1 shadow"
                                style={{ position: "absolute", bottom: "10px", right: "10px", cursor: "pointer",  }} />
                            </label>
                      </div> */}

                         <Form.Control type="hidden" value={songid} onChange={(e) => setSongId(e.target.value)} autoFocus />
                      
                         <Form.Label>User Playlists </Form.Label>
                    {/* <Form.Select className="mb-3" aria-label="Default select example" value={playUserList}>
                      
                        <option>Select Playlist</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                    </Form.Select> */}

                    <Form.Select className="mb-3" value={playlistId}
                      onChange={(e) => setPlaylistId(e.target.value)} >
                      <option value="">Select Playlist</option>

                        {playUserList.map((playlists) => (
                          <option key={playlists._id} value={playlists._id}>
                            {playlists.playlist}  {playlists._id}
                          </option>
                        ))}

                    </Form.Select>

                    <div style={{justifySelf:'end'}} className=''>
                      <Button variant="secondary" onClick={handleClosePlaymodal}>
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

export default UserPlaylist;
