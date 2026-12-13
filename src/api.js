const photo_url = "/data/photos.json"

export const fetchPhotos =  async() =>{
    try{
        const res = await fetch(photo_url)
        if(!res.ok) throw new Error(`Response ${res.status}`)
        const data =await res.json()
        return data.photos
    }catch(err){
        console.log(err.message)
        return []
    }
}