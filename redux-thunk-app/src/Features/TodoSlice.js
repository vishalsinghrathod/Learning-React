import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk(
    'todos/fetchTodos',
    async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos")
        const data = await response.json();
        return data;
    }
);

const initialState = {
    todos: [],
    status: 'idle',
    error: null,
};

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
      // Synchronous reducers (if any) can be added here 
    },

    extraReducers: (builder) => {
       builder.addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
       })

       builder.addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.todos = action.payload;
       })

       builder.addCase(fetchTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
       })
    },
});
export default todoSlice.reducer;