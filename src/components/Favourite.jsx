import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function Favourite(){
    const { favourites, removeFavourite } = useContext(StudentContext)

    return (
        <div>
            <h2 className="text-2xl font-medium mb-5">Favourite Students</h2>
            {favourites.length === 0 ? <p className="text-gray-600">No favourite students added yet.</p> : ""}
            {
                favourites.map((student) => {
                    return (
                        <div key={student.id} className="flex justify-between items-center border border-black p-3 rounded-md my-3">
                            <div>
                                <p className="font-medium">{student.name}</p>
                                <p className="text-gray-600">Roll No: {student.rollNo}</p>
                            </div>
                            <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => removeFavourite(student.id)}>Remove</button>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default Favourite;