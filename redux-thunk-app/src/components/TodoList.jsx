import React, {useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import { fetchTodos } from '../Features/TodoSlice';

const TodoList = () => {
  const {todos, status, error} =useSelector((state) => state.todos );
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "idle") {
        dispatch(fetchTodos())
    }
  }, [dispatch, status]);

  return(
    <div style={{textAlign: 'center', marginTop: '20px'}}>
        <h2>Todo List with Thunk</h2>
        {status === 'loading' && <p>Loading...</p>}
        {status === 'failed' && <p>Error: {error}</p>}
        {status === 'succeeded' && (
            <ul>
                {todos.slice(0,5).map((todo) =>(
                    <li key={todo.id}>{todo.title}</li>
                ))}
            </ul>
        )}
    </div>
  )
}
export default TodoList;