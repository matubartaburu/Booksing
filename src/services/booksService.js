 import { supabase } from "../supabaseCliente";
 
export async function getBooks() {
   const { data, error } = await supabase.from('book').select('*'); 
   console.log("Respuesta de Supabase:", { data, error });
  if(error) throw error; 
  return data; 
  } 

   export async function addBooks(book) {
      const {data, error} = await supabase.from('book').insert([book]); 
      if(error) throw error; 
      return data; 
   };

   export async function deleteBook(book) {
      const {data, error} = await supabase.from('book').delete().eq('title', book.title);  
      if(error) throw error; 
      return data; 
      
   }
