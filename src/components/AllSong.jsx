
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
//import { doctorList, updateUser, userDelete, userList } from "../api/userAPI";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit, FaRegPlayCircle } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { TbCameraPlus } from "react-icons/tb";
import { SongsList, updateSong } from "../api/songAPI";
import './createplaylist.css'
import { useMemo } from "react";

const AllSong = () => {
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [artist, setArtist] = useState("");
  const [song, setSong] = useState("");
  
  const [imagePath, setImagePath] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [id, setId] = useState(null);
  const [preview, setPreview] = useState("");
  const [songsList, setSongsList] = useState([]);
  //const [songs, setSongs] = useState([]);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

  const [showmusic, setShowmusic] = useState(false);
    //const [showPlayer, setShowPlayer] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);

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

  // 🎵 remove duplicates
  // const uniqueSongs = [
  //   ...new Map(songsList.map(songn => [songn.song, songn])).values()
  // ];


  const handleEditSubmit = async (e) => {
                 e.preventDefault();
                            try {
                
                              const formData = new FormData();
                              formData.append("id", id);
                              formData.append("playlist", song);
                              formData.append("artist", artist);

                              const res = await updateSong(id,{song , artist});
                
                                console.log("update  ----",res.data)
                                if (res.data.success) {
                                    toast.success("Song detail updated successfully");
                  
                                    setShow(false);
                                    fetchSongs();
                                    
                                } else {
                                  toast.error(res.data.msg);
                                  setShow(false);
                                }
                            } catch (error) {
                                console.log(error)
                                toast.error("Failed to update Song details");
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

  const handleShow = (song) => {
  
        setId(song._id);
        setSong(song.song);
        setArtist(song.artist);
       
        setShow(true);
  
      console.log("modal", song.song, song.artist ,song._id) ;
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


   const Showmusic = (song) => {
      setCurrentSong(song);
      setShowmusic(true);
  };


  useEffect(() => {
    fetchSongs();
  }, []);

  if (loading) return <p>Loading songs list...</p>;

  return (

    <>
      <div className="card shadow mt-5 mx-4 tabledivsong">
        <div className="card-header">
          <h4 className=" fw-bold text-light ">Songs List</h4>
        </div>

        <div className="card-body">
          {songsList.length === 0 ? (
            <p className="text-center">No Users found</p>
          ) : (
            <table className="table table-bordered table-hover">
              <thead className="table-primary">
                <tr>
                  <th>#</th>
                  <th>Created by</th>
                  <th>Playlist </th>
                  <th colSpan={2}> Songs</th>
                  <th>Artist name</th>
                  {/* <th style={{ width: "25%" }}>Audio/Song</th> */}
                  <th colSpan={2}>Actions</th>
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
                {songsList.map((a, index) => (
                  <tr key={a._id}>
                    <td>{index + 1}.</td>
                    <td>{a.createdBy.name}</td>
                    <td>{a.playlistId.playlist}</td>
                     <td>
                      {/* <audio controls className="w-100">
                      <source src={a.audiofile} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio> */}
                     <FaRegPlayCircle color="#1db954" size={30} onClick={() => Showmusic(a)} />
                    </td>
                    <td>{a.song}</td>
                    <td>{a.artist}</td>
                    {/* http://localhost:7005/uploads/1769191281767.mp3 */}
                   
                    <td><Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23} /> </Button></td>

                    {/* <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteUser(a._id)} size={23}/> </Button></td>
                                 */}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>


      <div>
        <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} className="allsongmodal">
          <div className="allsongmodaldiv" style={{backdropFilter:"blur(10px)"}}>
          <Modal.Header closeButton className="text-light">
            <Modal.Title>Edit Songs details</Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-light">
            <Form onSubmit={handleEditSubmit}>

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

              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Song Name </Form.Label>
                <Form.Control type="text" value={song} onChange={(e) => setSong(e.target.value)} placeholder="Name" autoFocus />
              </Form.Group>
              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Artist name</Form.Label>
                <Form.Control type="text" value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="abc@gmail.com" autoFocus />
              </Form.Group>

              <div style={{ justifySelf: 'end' }} className=''>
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







      <Modal show={showmusic} onHide={() => setShowmusic(false)} dialogClassName="modal-100w" className="playlistmodal" 
              style={{maxWidth:"900px"}} centered>
      
             <div className="playlistmodaldiv" style={{backdropFilter:"blur(10px)"}}>
              {/* <Modal.Header closeButton>
                <Modal.Title id="example-custom-modal-styling-title text-light">
                  {currentSong?.song}
                  <h6>Artist : {currentSong?.artist}</h6>
                </Modal.Title>
              </Modal.Header> */}
              <Modal.Body className="text-light d-flex" style={{alignItems: "center"}} closeButton>
                <div  className="ms-4">
                  <img src={currentSong?.songImage} alt="songimage" style={{width:"100px"}}/>
                  {/* <h5>{currentSong?.song}</h5>
                  <h6>Artist : {currentSong?.artist}</h6> */}
                </div>
                <div className="ms-4">
                  
                  <h5>{currentSong?.song}</h5>
                  <h6>Artist : {currentSong?.artist}</h6>
                </div>
                
                <div className="ms-4 w-100">
                    {/* <audio controls autoPlay className="w-100 mt-3" src={currentSong.audiofile} /> */}
                    {currentSong?.audiofile && (
                      <audio controls className="w-75">
                        <source src={currentSong.audiofile} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                    )}
                </div>
              </Modal.Body>
              </div>
            </Modal>

    </>
  );
};

export default AllSong;
