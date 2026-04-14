import { Link } from "react-router-dom";

function Navbar(){
    return (
        <div className="bg-gray-800 p-4  border-b border-blue-600">
            <h1 className="text-white text-xl font-medium text-center">Student Favourite List</h1>
            <div className="flex gap-5">
                <Link to="/" className="text-white hover:underline">Students</Link>
                <Link to="/favourites" className="text-white hover:underline">Favourites</Link>
            </div>
        </div>
    )
}
export default Navbar;