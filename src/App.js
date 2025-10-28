import './App.css';
import { useState } from 'react';
import Home from './pages/Home';
import Challenge from './pages/Challenge';
import Ranking from './pages/Ranking';
import MyBooks from './pages/MyBooks';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Book from './components/Books';

function App() {

  const [books, setBooks] = useState([]); 
  const[showForm, setShowForm] = useState(false); 
 const [newBook, setNewBook] = useState({
  title : "", 
  author : "", 
   image: "",
  progress : "", 
  finishedDate: null,
  valoration: "",  

 }
 ); 

 const handleAddBook= () =>  { 
  setShowForm(!showForm); 
 }

   // Actualiza los valores del libro mientras el usuario escribe
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };
function agregarLibro() { 

  if(!newBook.title || !newBook.author || !newBook.image || !newBook.progress || !newBook.valoration) {
  alert ("Completar todos los campos")
return; 
  } 
  setBooks([...books, newBook]); 
  setNewBook({title : " " , author : " ", image: " " , progress: " ", finishedDate: null, valoration: " "  })
  setShowForm(false); 
};

function eliminarLibro(titulo){ 
 setBooks (books.filter(book => book.title !== titulo)); 
}


  return (

  
    
    <BrowserRouter>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">HOME</Link> |{" "}
        <Link to="/challenge">Challenge</Link>
        <Link to="/rankings">RANKINGS</Link>
        <Link to= "/MyBooks">MYBOOKS</Link>
        
      </nav>

      <h2> 
        <button onClick={handleAddBook} >
        {showForm ? 'Cancel' : 'addBook'}
        </button>
          </h2>

{showForm && (
 <div>
  <input type='text' name='title' placeholder='Titulo:  ' value={newBook.title} onChange={handleChange} /> 
  <input type='text' name='author' placeholder='AUTHOR: ' value={newBook.author} onChange={handleChange}  />
  <input type='text' name='image' placeholder='UrlImage: ' value={newBook.image} onChange={handleChange} /> 
   <input type='text' name='progress' placeholder='BookProgress:' value={newBook.progress} onChange={handleChange} />
  <input type='number' name='valoration' placeholder='Puntuation:' value={newBook.valoration} onChange={handleChange} />
  <button onClick={agregarLibro}>Add</button>
  </div>
  )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path = "/rankings" element={<Ranking/>} />
        <Route path = "/MyBooks" element = {<MyBooks books={books} eliminarLibro={eliminarLibro}/>}/>      </Routes>
    </BrowserRouter>
  );
}

export default App;
