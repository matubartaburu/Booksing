import { useState } from "react";
import { deleteBook } from "../services/booksService";
export default function Book({title, author, published, image, progress, finishedDate, valoration, eliminarLibro}) {
const[bookProgress, setBookProgress] = useState(progress); 

let buttonText = ""

if(progress === 'reading') {

    buttonText = "Update progress"
}
else if(progress ===  'finished') {
    
    buttonText = 'ReReadingIt'
}else { 
buttonText = 'Start Reading'

}
const handleEliminarLibro = () => { 
const confirmar = window.confirm("Estas seguro que quieres eliminar este libro?")
  if(confirmar) { 
    eliminarLibro(title); 
  }
}



return(
<div>

<h3>{title}</h3>

<p>{author}</p>

<p>💫Valoration: {valoration}</p>

</div>
)

}