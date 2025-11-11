import Book from "../components/Books.jsx";
import { supabase } from "../supabaseCliente.js";
import { deleteBook, getBooks } from "../services/booksService.js";

function MyBooks({books, eliminarLibro}) { 
 const handleDelete = async(book) => {
  try { 
    await deleteBook(book); 
    eliminarLibro(book.title);
  } catch(error) {
    console.error("Error al eliminar", error); 
  }
};

return(
  
<div>
{books && (
books.map((book) => (
  <div key={book.id}>
   title={book.title}
   author={book.author}
   image={book.url}
   progress={book.progress}
   valoration={book.valoration}
   finishedDate={book.finishedDate}
   <button onClick={() => handleDelete(book)}>🚮</button>
  </div> 
  
)))

}
  
</div>


)


}
export default MyBooks