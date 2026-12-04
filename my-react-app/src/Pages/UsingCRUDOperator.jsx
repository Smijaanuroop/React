import React from "react"
import { useState } from "react"
function UsingCRUDOperator() {
 const [arr, setArr]= useState([])
 const [text,setText]= useState("")
 const [editIndex,setEditIndex] =useState(null);
 
 const handleAdd = ()=> {
    if (text.trim() !== ""){
        setArr([...arr,text.trim()])
        setText("")
    }
 }

 const handleEdit = (index)=> {
    setText(arr[index]);
    setEditIndex(index);
 }
 const handleUpdate= ()=> {
    if (text.trim() !=="") {
        const update = [...arr];
        update[editIndex]=text.trim();
        setArr(update);
        setText("");
        setEditIndex(null)
    }
 }

 const handleDelete = (index)=>{
    const confirmDelete = window.confirm("Are you sure want to delete this item");
    if (confirmDelete){
        const update = arr.filter((_,i)=> i !== index)
        setArr(update)
    }
 }
  return (
   <>
   <h2> CRUD Using Array</h2>
   <div>
    <h1>Welcome</h1>
    <p>Register as a Student</p>
   </div>
   <hr/>
   <input value = {text}
    type="text"
    onChange={(e)=> setText(e.target.value)}
    placeholder="Enter text"
    />
    {editIndex === null ?  (
    <button onClick={handleAdd}>Add</button>
) : (
    
        <button onClick={handleUpdate}>Update</button>
    )}
    <ul>
        {arr.map((item,index)=>(
            <li key={index}>
                {item}
                <button onClick={()=> handleEdit(index)}>Edit</button>
                <button onClick={()=> handleDelete(index)}>Delete</button>
        </li>
    ))}   
    </ul>
   </>
  )  
}
export default UsingCRUDOperator