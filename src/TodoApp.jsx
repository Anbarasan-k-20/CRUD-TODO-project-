import React, { useEffect, useState } from 'react'
import { RiTodoFill } from "react-icons/ri";
const TodoApp = () => {
    // this is for fetch the data form the title and description from the input box
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    // to assign the  values  to the Todos
    const [todos,setTodos]=useState([]);
    //to show the error and success messages
    const [error,setError]=useState("");
    const [message,setMessage]=useState("");

    const [editId,setEditId]=useState(-1);

    const [editTitle,setEditTitle] = useState("");
    const [editDescription,setEditDescription] = useState("");

// delete function

const handleDelete=(id)=>{
    if(window.confirm('Are You sure to delete')) {
        fetch(apiUrl+'/todos/'+id,{
            method:'DELETE',
        }).then(()=>{
           const updatedDelLists = todos.filter((items)=>items._id !==id)
           setTodos(updatedDelLists)
        })
    }
}

    // const handleDelete=(id)=>{
    //     if(window.confirm('Are you sure to delete this Item?')){
    //         fetch(apiUrl+'todos/'+id,{
    //             method:'DELETE',
    //         }).then(()=>{
    //             const updatedDelLists = todos.filter((items)=>items._id !== id)
    //             setTodos(updatedDelLists)
    //         }
    //         )
    //     }
    // }

    setTimeout(() => {
        setError("")
        setMessage("")
    },10000);

    const handleEdit = (items)=>{
        setEditId(items._id)
        setEditTitle(items.title)
        setEditDescription(items.description)
    }


    //for the update have to use post method AND it similar like create elements
    const handleUpdate=()=>{
        if(editTitle==""||editDescription=="")return;
        fetch(apiUrl+'/todos/'+editId,{
            method:"PUT",
            headers:{'Content-type':'application/json'},
            body:JSON.stringify({
                title:editTitle,
                description:editDescription,    
            })
        })
        .then((res)=>{
            if(res.ok){
                const updatedTodos = todos.map((item)=>{
                    if(item._id==editId){
                        item.title=editTitle;
                        item.description=editDescription;
                    }return item;

                })
                setTodos(updatedTodos)
                setMessage("Todo Updated succesfully")
                setEditId(-1)
            }else{
                setError("Unnable to create the todo(Might be Server issue!)")
                setMessage("")
            }
        }).catch(()=>{
            setError("Server cannot be reachable!")
            setMessage("")
        })
    }
    //useEffect for call the show todo lists function HANDLECLICK

    useEffect(()=>{
        showList()
    },[])

    // common api URL
    const apiUrl ='http://localhost:4000'
    const handelClick=()=>{
        if(title==""||description=="")return;
        fetch(apiUrl+'/todos',{
            method:"POST",
            headers:{'Content-type':'application/json'},
            body:JSON.stringify({title,description})
        })
        .then(res=> res.json())
        .then(newTodo =>{
                setTodos([...todos,newTodo])
                setMessage("Todo Created succesfully")
                setError("")
                setTitle("")
                setDescription("")
        }).catch(()=>{
            setError("Server cannot be reachable!")
            setMessage("")
        })
    }

    const showList=()=>{
        fetch(apiUrl+'/todos')
        .then((res)=>res.json())
        .then((res)=>setTodos(res))
    }


  return (
    <>
    <h2 className='text-center bg-success py-3'><span className=''><RiTodoFill /></span>Todo App</h2>
        <div className="container">
            <div className="form-group">
                <input type="text" 
                    className='form-control my-2' 
                    placeholder='Enter Title' 
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                    />
                <input type="text" 
                    className='form-control my-2' 
                    placeholder='Enter Description'
                    value={description}
                    onChange={(e)=>setDescription(e.target.value)}
                    />
                {/* <button onClick={showList}>Show list </button> */}
                <button type='submit' className='btn btn-success my-2' onClick={handelClick}>Submit</button>
            </div>
                {message &&<p className='text-success'>{message}</p>}
                {error && <p className='text-danger'>{error}</p>}
                <div className='container-sm my-2'>
                    <ul className='list-group'>
                        {
                        todos.map((items)=>{
                            return<li className='list-group-item bg-light d-flex justify-content-between align-items-center mb-3'>
                            <div className='d-flex flex-column'>
                                { editId == -1 || editId!==items._id ?
                                <>
                                    <span className='fw-bold mt-2 mb-3'>{items.title}</span>
                                    <span className='mb-2'>{items.description}</span>
                                </> : <> 
                                <div>
                                    <input type="text" 
                                            className='form-control my-2' 
                                            placeholder='Enter Title' 
                                            value={editTitle}
                                            onChange={(e)=>setEditTitle(e.target.value)}
                                    />
                                    <input type="text" 
                                        className='form-control my-2' 
                                        placeholder='Enter Description'
                                        value={editDescription}
                                        onChange={(e)=>setEditDescription(e.target.value)}
                                    />
                                </div>
                                </>
                                }
                            </div>
                            <div className='d-flex gap-2'>
                                { 
                                editId == -1 || editId!== items._id ? 
                                <button onClick={()=>{handleEdit(items)}} className='btn btn-warning'>Edit</button> : <button onClick={handleUpdate}>Update</button>}
                                { 
                                editId == -1 || editId!== items._id ? 
                                <button onClick={()=>handleDelete(items._id)} className='btn btn-danger'>Delete</button>:
                                <button className='btn btn-danger' onClick={()=>setEditId(-1)}>Cancel</button>}
                            </div>
                            </li>
                        })
                        }
                    </ul>
                </div>
        </div>
    </>
  )
}

export default TodoApp