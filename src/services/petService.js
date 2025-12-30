const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/pets`;
import axios from 'axios'


const index = async ()=> {
    try{
        const response = await axios.get(BASE_URL);
        return response.data.pets
    }catch(error){
        console.log(error)

    }
}

export {
    index
}