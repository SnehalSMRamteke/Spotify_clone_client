import React, { useEffect, useState } from 'react'
import { SongsList } from '../api/songAPI';
import { toast } from 'react-toastify';
import { HiOutlineMusicNote } from 'react-icons/hi';
import { getloggedUser } from '../api/userAPI';
import { Modal } from 'react-bootstrap';

const Search = ({searchquery}) => {

 //  const [searchquery, setSearchQuery] = useState("");
   const [songsList, setSongsList] = useState([]);
   const [loading, setLoading] = useState(true);
   const [user,setUser] = useState()
   const [showPlayer, setShowPlayer] = useState(false);
   const [currentSong, setCurrentSong] = useState(null);
   //const [activePage, setActivePage] = useState("dashboard");
   

   const fetchSongs = async () => {
           try {
       
             const res = await SongsList();
             console.log("SONGS  👉search", res.data.Allsongs);
   
             setSongsList(res.data.Allsongs || []);
       
           } catch (error) {
             toast.error(error.response?.data?.msg || "Error fetching appointments");
           } finally {
             setLoading(false);
           }
       };

       useEffect(() => {
          fetchSongs();
        }, []);

    //  🎵 remove duplicates
  const uniqueSongs = [
    ...new Map(songsList.map(songn => [songn.song, songn])).values()
  ];

  // after fetching songs 👇 filter and search
  const filteredSongs = uniqueSongs.filter(song =>
    song.song?.toLowerCase().includes(searchquery.toLowerCase()) ||
    song.artist?.toLowerCase().includes(searchquery.toLowerCase())
  );

   async function fetchUser(){
        const res = await getloggedUser()
        console.log(res.data)
        if(res.data.success){
          setUser(res.data.user)
        }
      }

    const playSong = (song) => {
      setCurrentSong(song);
      setShowPlayer(true);
    };


  // useEffect(() => {
  //         // fetchSongs();
  //        if (searchquery.trim()) {
  //         setActivePage("SEARCH");
  //         fetchUser();
  //       }
       
  //     }, [searchquery]);
  

  return (
    <div>



       {/* Search song/artist Section */}
                {filteredSongs.length === 0 ? (
                    <p className="text-center">No Songs found .... </p>
                  ) : (
                    <div> 
                        {/* Songs Section */}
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
                            
                             {/* Play Overlay */}
                            <div className="play-btn">
                              <HiOutlineMusicNote size={30}  />
                            </div>
                            {/* <HiOutlineMusicNote size={38} /> */}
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

export default Search