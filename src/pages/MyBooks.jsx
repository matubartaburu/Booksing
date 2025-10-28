import Book from "../components/Books.jsx";
function MyBooks({books, eliminarLibro}) { 

return(
<div> 
    { books.map((book, i) => (
        <Book 
        key={i} 
        title={book.title}
        author={book.author}
        image={book.image}
        progress= {book.progress}
        valoration={book.valoration}
        finishedDate={book.finishedDate}
        eliminarLibro= {eliminarLibro}
        
    />
  
    ))} 

      </div>
  );

}
export default MyBooks