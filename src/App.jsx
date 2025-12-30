import { useEffect, useState } from "react"
import * as petService from './services/petService'
import './App.css'
import PetList from "./components/PetList/PetList"


function App() {
    const [pets, setPets] = useState([])

    useEffect(()=>{
      const getAllPets = async () =>{
        try{
        const pets = await petService.index()
        setPets(pets)
      }catch(error){
        console.log(error)
      }}
      getAllPets()
    },[])


  return <PetList pets={pets}/>
  
}

export default App
