import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function StudentList(){
    const { students, favourites, addFavourite } = useContext(StudentContext)

    return (
        <div>
            <h2 className="text-2xl font-medium mb-5 text-center">All Students</h2>
            {
                students.map((student) => {
                    const alreadyAdded = favourites.find((item) => item.id === student.id)
                    return (
                        <div key={student.id} className="flex justify-between items-center border border-black p-3 rounded-md my-3">
                            <div>
                                <p className="font-medium">{student.name}</p>
                                <p className="text-gray-600">Roll No: {student.rollNo}</p>
                            </div>
                            {alreadyAdded ? 
                                <button className="bg-gray-400 text-white p-2 rounded-md" disabled>Added</button>
                                :
                                <button className="bg-green-500 text-white p-2 rounded-md" onClick={() => addFavourite(student)}>Add to Favourite</button>
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}
export default StudentList;