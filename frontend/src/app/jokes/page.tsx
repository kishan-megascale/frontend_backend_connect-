"use client"

import { fetchJokes } from "@/src/features/jokes/jokesSlice";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks"
import { useEffect } from "react";

function Jokes() {

     const { lists,error,loading } = useAppSelector((state) => state.jokes );
     const dispatch = useAppDispatch();

     useEffect(() => {

        dispatch(fetchJokes())


     }, [dispatch] )

    if(loading) return <p>Loading....</p>
    if(error) return <p>Error : {error}</p>



  return (
    <>  
      <main>
        <h1>Jokes</h1>
        {/* {

            lists.length === 0 && <p>No jokes found</p>

        } */}

        <ul>
            {
    
                lists.map((list,id) => <li key={list?.id} >
                    <h3>{list?.title}</h3>
                    <p>{list?.content}</p>
                </li>  )


            }
        </ul>


      </main>
    </>
  )
}

export default Jokes
