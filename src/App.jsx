import { useEffect, useState } from 'react'
import './App.css'
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Filter from "./components/Filter";
import {apiUrl,filterData} from "./data";
import Spinner from "./components/Spinner";
import {toast} from "react-toastify";

const App = () => {
  
  const[courses,setCourses]=useState(null);
  const[loading,setLoading]=useState(true);


  async function fetchData()
  {
    setLoading(true);
    try{
      let response=await fetch(apiUrl);
      let output=await response.json();
      setCourses(output.data);
    }

    catch(error){
      toast.error("network issue occured");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  },[])

  return (
    <div className='container'>
      <div>
        <Navbar></Navbar>
      </div>
      <div>
        <Filter filterData={filterData}></Filter>
      </div>
      <div className='cards'>
      {
        loading ? (<Spinner/>) : (<Cards courses={courses}/>)
      }    
      </div>
    </div>
  )
}

export default App
