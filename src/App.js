import { Routes, Route } from "react-router-dom";
import StudentProvider from "./components/StudentContext";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import Favourite from "./components/Favourite";

function App(){
  return (
    <StudentProvider>
      <div className="bg-black" style={{minHeight:"100vh"}}>
        <Navbar/>
        <div className="bg-[#EFEFEF] p-10 m-10 border rounded-md">
          <Routes>
            <Route path="/" element={<StudentList/>} />
            <Route path="/favourites" element={<Favourite/>} />
          </Routes>
        </div>
      </div>
    </StudentProvider>
  )
}
export default App;