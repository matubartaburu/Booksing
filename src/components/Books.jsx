import { useState } from "react";
export default function Book({title, author, image, progress, finishedDate, valoration}) {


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



return(
<div>

<h3>{title}</h3>

<p>{author}</p>

<p>💫Valoration: {valoration}</p>


</div>
)

}