import React from 'react';
import { TodoProvider } from './Context/TodoContext';
import { Routes, Route, BrowserRouter } from 'react-router';
import TodoInput from './Components/TodoInput';
import TodoList from './Components/TodoList';
import Filter from './Components/Filter';
import './style/Todo.css'; 
import Navbar from './Components/Navbar';
import About from './Components/about.tsx';


const App: React.FC = () => (
  <TodoProvider>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <div className="container">
              <h1>Advanced Todo List</h1>
              <TodoInput />
              <Filter />
              <TodoList />
            </div>
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  </TodoProvider>
);



export default App;
