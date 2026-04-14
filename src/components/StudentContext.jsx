import { createContext, useState } from "react";

const StudentContext = createContext();

function StudentProvider(props){
    const students = [
        { id: 1, name: "Anu", rollNo: "1201" },
        { id: 2, name: "Priya", rollNo: "1202" },
        { id: 3, name: "Raj", rollNo: "1203" },
        { id: 4, name: "kani", rollNo: "1204" },
        { id: 5, name: "Divya", rollNo: "1205" },
        { id: 6, name: "vinusha", rollNo: "1206" },
        { id: 7, name: "Arun", rollNo: "1207" },
        { id: 8, name: "Mani", rollNo: "1208" }
    ]

    const [favourites, setFavourites] = useState([])

    function addFavourite(student){
        const alreadyExists = favourites.find((item) => item.id === student.id)
        if(!alreadyExists){
            setFavourites([...favourites, student])
        }
    }

    function removeFavourite(id){
        const newFavourites = favourites.filter((item) => item.id !== id)
        setFavourites(newFavourites)
    }

    return (
        <StudentContext.Provider value={{ students, favourites, addFavourite, removeFavourite }}>
            {props.children}
        </StudentContext.Provider>
    )
}

export { StudentContext };
export default StudentProvider;