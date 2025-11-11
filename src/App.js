import './App.css';
import { useEffect, useState } from 'react';
import Home from './pages/Home';
import Challenge from './pages/Challenge';
import Ranking from './pages/Ranking';
import MyBooks from './pages/MyBooks';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { addBooks, getBooks } from './services/booksService';
import Login from './pages/Login';

function App() {
  const [books, setBooks] = useState([]); 
  const[showForm, setShowForm] = useState(false); 
 const [newBook, setNewBook] = useState({
  title : "", 
  author : "", 
  published: "", 
   image: "",
  progress : "", 
  finishedDate: null,
  valoration: "",  
 }
 );
 useEffect(() => {   
  async function fetchBooks() {
    try {
      const data = await getBooks(); 
      console.log("Libros recibidos", data);
      setBooks(data); 
    } catch(error) {
    console.error("Error al traer los libros", error); 
    }
  } 

fetchBooks(); //para que se ejecute cuando se monta el componente. 
}, []); 

 const handleAddBook = () => { 
  setShowForm(!showForm);
}
   // Actualiza los valores del libro mientras el usuario escribe
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };
     
  const payLoad = { 
   title: newBook.title,
    author: newBook.author,
    url: newBook.image,                 
    process: null,                      
    published: newBook.published, 
    progress: newBook.progress,
    date_finished: newBook.finishedDate ? new Date(newBook.finishedDate).toISOString().slice(0,10) : null,
    valoration: Number(newBook.valoration)
  }

async function agregarLibro() { 
  if(!newBook.title || !newBook.author || !newBook.published || !newBook.image ||  !newBook.progress || !newBook.valoration) {
  alert ("Completar todos los campos")
  console.log(newBook);
return; 
  } 
  try { 
    await addBooks(payLoad); 
    setBooks([...books, payLoad]);
    setNewBook({title : " " , author : " ", published: " ",  image: " " , progress: " ", finishedDate: null, valoration: " "  })
    setShowForm(false); 
  } catch(error) {
    console.error("Error al agregar book", error); 
  } 

};

function eliminarLibro(titulo){ 
 setBooks(books.filter(book => book.title !== titulo)); 
}

return (
      <BrowserRouter>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">HOME</Link> |{" "}
        <Link to="/challenge">Challenge</Link>
        <Link to="/rankings">RANKINGS</Link>
        <Link to= "/MyBooks">MYBOOKS</Link>
        <Link to= "Login ">LOGIN</Link>
        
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
  <input type='text' name='published' placeholder='Year Published' value={newBook.published} onChange={handleChange}/>
  <input type='text' name='progress' placeholder='BookProgress:' value={newBook.progress} onChange={handleChange} />
  <input type='number' name='valoration' placeholder='Puntuation:' value={newBook.valoration} onChange={handleChange} />
  <button onClick={agregarLibro}>Add</button>
  </div>
  )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path = "/rankings" element={<Ranking/>} />
        <Route path = "/MyBooks" element = {<MyBooks books={books} eliminarLibro={eliminarLibro}/>}/> 
        <Route path = "/Login" element= {<Login/>}></Route>     
        </Routes>
    </BrowserRouter>
  );
  
}


export default App;
