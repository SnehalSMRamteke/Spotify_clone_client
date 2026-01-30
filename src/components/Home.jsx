import React, { useEffect } from 'react'
import { MusicNoteBeamed } from 'react-bootstrap-icons'
import { SongsList } from '../api/songAPI';
import { PlaysList } from '../api/playlistAPI';
import { useState } from 'react';
import { IoMusicalNotesOutline } from 'react-icons/io5';
import { HiOutlineMusicNote } from 'react-icons/hi';
import { PiPlaylist, PiPlaylistBold, PiPlaylistDuotone } from 'react-icons/pi';
import { FaPlay, FaPlayCircle } from 'react-icons/fa';
import { Modal } from 'react-bootstrap';
import  './home.css'
import { Outlet, useNavigate } from 'react-router-dom';

const Home = ({ searchQuery }) => {

  const [songsList, setSongsList] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [showPlayer, setShowPlayer] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);

  const BASEURL = 'http://localhost:7005/uploads/'

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const fetchPlaylist = async () => {
      try {
  
        const res = await PlaysList();
         
        console.log("Playlist  👉", res.data.Allplays);
        setPlaylists(res.data.Allplays || []);
  
      } catch (error) {
        toast.error(error.response?.data?.msg || "Error fetching appointments");
      } finally {
        setLoading(false);
      }
    };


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

   //  🎵 remove duplicates
  const uniqueSongs = [
    ...new Map(songsList.map(songn => [songn.song, songn])).values()
  ];

  // // after fetching songs 👇 filter and search
  // const filteredSongs = uniqueSongs.filter(song =>
  //   song.song?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //   song.artist?.toLowerCase().includes(searchQuery.toLowerCase())
  // );


    const playSong = (song) => {
      setCurrentSong(song);
      setShowPlayer(true);
    };

    useEffect(() => {
        fetchSongs();
        fetchPlaylist();
      }, []);

  return (
    <div>

      
       {/* Search song/artist Section
          {filteredSongs.length === 0 ? (
              <p className="text-center">No Songs found</p>
            ) : (
              <div> 
                  {/* Songs Section /}
          <section className="p-4">
            <h4 className="mb-3"> Songs</h4>
            <div className="row g-4 popsong mt-1 pb-4">
                
                {filteredSongs.map(song => (
                  // <div key={song._id} song={song} >
                  //   <h6 className="card-title mb-0"> {song.song} - {song.artist}</h6>
                  // </div>

                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={song._id} onClick={() => playSong(song)}>
                  <div className="card song-card bg-black text-white h-100">
                    <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center" style={{ height: 140 }}>
                      
                       {/* Play Overlay /}
                      <div className="play-btn">
                        <HiOutlineMusicNote size={30}  />
                      </div>
                      {/* <HiOutlineMusicNote size={38} /> /}
                       <img src={song?.songImage} alt={song?.song} width={160} height={130} className="song-image"   />
                    
                    </div>
                    <div className="card-body p-2">
                      <h6 className="card-title mb-0"> {song.song}</h6>
                      <small className="text-secondary"> {song.artist}</small>
                    </div>
                  </div>
                </div>

                ))}
              </div>

          </section>
           </div>
          )}

       */}
      

        {/* Songs Section */}
          <section className="p-4">
            <h4 className="mb-3">Popular Songs</h4>
            <div className="row g-4 popsong mt-1 pb-4">
               {uniqueSongs.map((a, index) => (
                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index} onClick={() => playSong(a)} >
                  <div className="card song-card bg-black text-white h-100">
                    <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center" style={{ height: 140 }}>
                      
                       {/* Play Overlay */}
                      <div className="play-btn">
                        <HiOutlineMusicNote size={30}  />
                      </div>
                      {/* <HiOutlineMusicNote size={38} /> */}
                       <img src={a?.songImage} alt={a?.song} width={160} height={130} className="song-image"   />
                    
                    </div>
                    <div className="card-body p-2">
                      <h6 className="card-title mb-0"> {a.song}</h6>
                      <small className="text-secondary"> {a.artist}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section> 

          {/* Albums Section */}
           <section className="p-4">
            <h4 className="mb-3">Albums</h4>
            <div className="row g-4 popplay mt-1  pb-4">
                {playlists.map((a, index) => (
                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index}>
                  
                  <div className="card album-card bg-black text-white h-100" onClick={() => navigate(`/songs/${a._id}`)}>
                  
                    <div className="card-img-top bg-secondary album-img d-flex align-items-center justify-content-center" style={{ height: 140 }}>
                       
                      {/* <img src={`${BASEURL}/vinyl-record-with-album-cover-on-package-music-retro-vintage.jpg`} alt={a?.playlist} width={145} height={140} style={{}} /> */}
                      <img src={a?.playlistcover} alt={a?.playlist} width={145} height={140}  />
                      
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
                <Modal.Title>{currentSong?.song}</Modal.Title>
              </Modal.Header>
              <div style={{objectFit: "cover", justifySelf:"center"}} >
                 <img src={currentSong?.songImage} alt={currentSong?.song} width={200} height={200} style={{ borderRadius: "20%"}} />
              </div>
              
              <Modal.Body className="text-center ">
                <p className="">
                  Artist : {currentSong?.artist}
                </p>

                {currentSong?.audiofile && (
                  <audio controls autoPlay className="w-100 mt-3" src={currentSong.audiofile} />
                )}
              </Modal.Body>
            </div>
        </Modal>
    </div>
   
  )
}

export default Home