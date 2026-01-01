import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";


export interface joke {

    id : number,
    title : string,
    content : string,

}

export interface jokesState  {

    lists : joke[],
    loading : boolean,
    error : string | null,
    

}

const initialState : jokesState = {

    lists : [],
    loading : false,
    error : null,


}

export const fetchJokes = createAsyncThunk<joke[],void,{ rejectValue : string }>("jokes/fetchJokes" , async (_,{rejectWithValue}) => {

   try {

    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/jokes`);
    return res.data
    
   } 
   
   catch (error : any) {

    return rejectWithValue(

        error.response?.data?.message || "failed to fetch jokes"
    )
    
   }


} )


const jokesSlice = createSlice({

    name : "jokes",
    initialState,
    reducers : {





    },
    extraReducers : (builder) => {

        builder.addCase(fetchJokes.pending, (state) => {

            state.loading = true ;
            state.error = null ;

        } )

        builder.addCase(fetchJokes.fulfilled, (state,action : PayloadAction<joke[]> ) => {

            state.loading = false;
            state.lists = action.payload ;

        } )

        builder.addCase(fetchJokes.rejected , (state,action) => {

            state.loading = false ;
            state.error = action.payload || "something went wrong"

        } )

    }

})

export default jokesSlice.reducer ;






