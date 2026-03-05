import axiosInstance from "./axiosInstance";


export const saveSong = (formData) => {
  return axiosInstance.post("/song/songs", formData, {headers: {
    "Content-Type": "multipart/form-data",
  }},);
};

//get songs all
export const SongsList = (data)=>{
    return axiosInstance.get("song/songs" ,data)
}

//get song
export const SongById = ( id)=>{
   // console.log(`song/songs/${ID}`)
    return axiosInstance.get(`song/songs/${id}`)
}

//update song
export const updateSong = ( id ,data)=>{
    return axiosInstance.put(`song/songs/${id}` , data)
}

//delete song
export const userSongdelete = (id ,data)=>{
    return axiosInstance.delete(`song/songs/${id}` , data)
}


//add song ♥
export const favourites = ( id)=>{
   // console.log(`song/songs/${ID}`)
    return axiosInstance.post(`song/favourites/${id}`)
}

//get song ♥
export const favouritesget = ()=>{
   // console.log(`song/songs/${ID}`)
    return axiosInstance.get(`song/favourites`)
}

//delete song ♥
export const favDelete = (id)=>{
   // console.log(`song/songs/${ID}`)
    return axiosInstance.delete(`song/favourites/${id}`)
}


//craete playlist by user
export const AddplaylistUser = (data)=>{
  return axiosInstance.post(`song/addplaylistUser` , data)
}


// export const saveSong = (formData) => {
//   return axios.post("/songs", formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//       Authorization: `Bearer ${localStorage.getItem("token")}`,
//     },
//   });
// };
