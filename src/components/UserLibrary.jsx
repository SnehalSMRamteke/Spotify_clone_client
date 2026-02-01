import React, { useEffect, useState } from 'react'
import { favDelete, favouritesget } from '../api/songAPI';
import { HiOutlineMusicNote } from 'react-icons/hi';
import './createplaylist.css'
import { Button, Form, Modal, Spinner } from 'react-bootstrap';
import { AiTwotoneDelete } from 'react-icons/ai';
import { RiDeleteBin5Line } from 'react-icons/ri';
import { toast } from 'react-toastify';
import { FaPlay } from 'react-icons/fa';
import { playlistfav, savePlaylist } from '../api/playlistAPI';
import { useNavigate } from 'react-router-dom';


const UserLibrary = () => {

    const [songsList, setSongsList] = useState([]);
    const [playlistsList, setPlaylistsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPlayer, setShowPlayer] = useState(false);
    const [currentSong, setCurrentSong] = useState(null);
    const [playlist, setPlaylist] = useState("");
    const [playlistcover, setPlaylistcover] = useState("");

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    //const handleShow = () => setShow(true);
    const navigate = useNavigate();

    const fetchSongs = async () => {
        try {
    
          const res = await favouritesget();
          console.log("SONGS  👉", res.data.favs);
          setSongsList(res.data.favs || []);
    
        } catch (error) {
          toast.error(error.response?.data?.msg || "Error fetching appointments");
        } finally {
          setLoading(false);
        }
      };

      const fetchplaylist = async () => {
        try {
    
          const res = await playlistfav();
          console.log("Plays  👉", res.data.Allplays);
          setPlaylistsList(res.data.Allplays || []);
    
        } catch (error) {
          toast.error(error.response?.data?.msg || "Error fetching appointments");
        } finally {
          setLoading(false);
        }
      };

    const playSong = (song) => {
      setCurrentSong(song);
      setShowPlayer(true);
    };

    const deletefav = async (SId) => {
      console.log(">>>", SId);
          try {
              const res = await favDelete(SId);
              console.log(">>>", res.data);
              toast.success( res.data.msg)
              fetchSongs();
            
          } catch (error) {
              console.log("error ", error);
          }
        }

  
    const AddPlaylist = (song) => {
      setShow(true);
    };


      // 🔹 Submit playlist
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("playlist", playlist);
    //  formData.append("playlistcover", playlistcover)
      console.log(formData)
      const res = await savePlaylist(formData);
        console.log(res ,"res")

      if (res.data.success) {
          toast.success("Playlist created successfully");
          setPlaylist("");
         // setPlaylistcover(null);
         setShow(false);
          
      } else {
        toast.error(res.data.msg);
        setShow(false);
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to create appointment");
    } finally {
      setLoading(false);
    }
  };

    
      useEffect(() => {
          fetchSongs();
          fetchplaylist()
        }, []);

  return (
    <div>

        {/* ♥ Songs Section */}
                  <section className="p-4">
                    <h4 className="mb-3">My Favrouite Songs🧡</h4>
                     {songsList.length === 0 ? (
                    <p className="text-center">No Favs songs found</p>
                    ) : (
                    // <div className="row g-4 popsong mt-1 pb-4">
                    //    {songsList.map((a, index) => (
                    //     <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index} onClick={() => playSong(a)}>
                    //       <div className="card song-card bg-black text-white h-100">
                    //         <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center" style={{ height: 140 }}>
                              
                    //            {/* Play Overlay */}
                    //           <div className="play-btn">
                    //             <HiOutlineMusicNote size={30}  />
                    //           </div>
                    //           {/* <HiOutlineMusicNote size={38} /> */}
                    //            <img src={a?.songImage} alt={a?.song} width={160} height={130} className="song-image"   />
                            
                    //         </div>
                    //         <div className="card-body p-2">
                    //           <h6 className="card-title mb-0"> {a.song}</h6>
                    //           <small className="text-secondary"> {a.artist}</small>
                    //         </div>
                    //       </div>
                    //     </div>
                    //   ))}
                    // </div>






          <div className="container-fluid popsongfavs mt-1 pb-4 text-light">
            {songsList.map((a, index) => (
              <div className="row align-items-center py-2 px-3 song-row hover-effect" key={index}  >

                {/* Index Number */}
                <div className="col-1 text-light text-end pe-3">
                  {index + 1}
                </div>

                {/* Image & Title Info */}
                <div className="col-6 col-md-5 d-flex align-items-center">
                  <div className="position-relative me-3" style={{ width: 40, height: 40 }}>
                    <img 
                      src={a?.songImage} 
                      alt={a?.songId?.song} 
                      className="rounded" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>
                  <div className="text-truncate">
                    <h6 className="text-white mb-0 text-truncate">{a.songId.song}</h6>
                    <small className="text-light d-md-none">{a.songId.artist}</small>
                  </div>
                </div>

                {/* Artist Column (Visible on Medium screens+) */}
                <div className="col-md-4 d-none d-md-block text-light">
                  {a.songId.artist}
                </div>

                {/* Duration or Icon */}
                <div className="col-1 col-md-1 text-end text-light">
                  <HiOutlineMusicNote size={20}  onClick={() => playSong(a)} style={{ cursor: 'pointer', borderRadius: '4px' }}/>
                </div>

                <div className="col-1 col-md-1 text-end text-danger">
                  <RiDeleteBin5Line  size={20}  style={{cursor:"pointer"}} onClick={() => deletefav(a._id)} />
                </div>
                <hr />
              </div>
            ))}
          
          </div>
        )}
                  </section>


{/* Albums Section */}
           <section className="p-4 container-fluid ">
            <h4 className="mb-3">My Playlists 🎼</h4>
           
            <div className="row g-4 popplay mt-1  pb-4">
            <div className=' text-end'>
                   <Button variant="outline-light" onClick={() => AddPlaylist()} >Add Playlist</Button>
              </div>
           
                {playlistsList.map((a, index) => (
                  
                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index}>
                  <div className="card album-card bg-black text-white h-100" onClick={() => navigate(`/songs/${a._id}`)}>
                  
                    <div className="card-img-top bg-secondary album-img d-flex align-items-center justify-content-center" style={{ height: 140 }}>
                      {/* <img src={`${BASEURL}/vinyl-record-with-album-cover-on-package-music-retro-vintage.jpg`} alt={a?.playlist} width={145} height={140} style={{}} /> */}
                      <img src={a?.playlistcover} alt={a?.playlist} width={150} height={140}  />
                    </div>
                   
                    {/* Play button */}
                    <div className="play-btn">
                      <FaPlay />
                    </div>
                  
                    <div className="card-body p-2">
                      <h6 className="card-title mb-0">{a.playlist}</h6>
                      {/* <small className="text-secondary">{a.artist}</small> */}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section> 


         <Modal show={showPlayer} onHide={() => setShowPlayer(false)} size="md" >
              <div className='modalmain'>
              <Modal.Header closeButton  >
                <Modal.Title>{currentSong?.songId?.song}</Modal.Title>
              </Modal.Header>
              <div style={{objectFit: "cover", justifySelf:"center"}} >
                 <img src={currentSong?.songImage} alt={currentSong?.songId?.song} width={200} height={200} style={{ borderRadius: "20%"}} />
              </div>
              
              <Modal.Body className="text-center ">
                <p className="">
                  Artist : {currentSong?.songId.artist}
                </p>

                {currentSong?.audiofile && (
                  <audio controls autoPlay className="w-100 mt-3" src={currentSong.audiofile} />
                )}
              </Modal.Body>
            </div>
        </Modal>





        <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} style={{borderRadius:"20px"}} >
        <div className="modalcontent" style={{borderRadius:"20px"}}>
        <Modal.Header closeButton  >
          <Modal.Title  className="w-100 text-center">Create Playlist</Modal.Title>
        </Modal.Header>
        <Modal.Body  >
        <Form onSubmit={handleSubmit}>  
              
              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <Form.Label>Playlist Name</Form.Label>
                  <Form.Control type="text" name="playlist" value={playlist} onChange={(e) => setPlaylist(e.target.value)} placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
                  
              </Form.Group>
              {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <Form.Label>Playlist Cover</Form.Label>
                  <Form.Control type="file" name="playlistcover" onChange={(e) => setPlaylistcover(e.target.files[0])} placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
                  
              </Form.Group> */}

            <div style={{justifySelf:'end'}} className=''>
                      <Button variant="secondary" onClick={handleClose}>  Cancel</Button>
                      <Button type="submit" variant="primary" className="ms-2" disabled={loading} >
                        {loading ? <Spinner size="sm" /> : "Create Playlist"}
                      </Button> 
             </div>
          </Form>

          
          
        </Modal.Body>
        </div>

      </Modal>
 

    </div>
  )
}

export default UserLibrary