import {createClient} from "@supabase/supabase-js"; 

const supabaseUrl = "https://brvjhkctstpulooyeqpe.supabase.co"; 
const anon = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJydmpoa2N0c3RwdWxvb3llcXBlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NTY3MDUsImV4cCI6MjA3NzIzMjcwNX0.7t5CpoSEEy3fU7tH5buQGPQowhyCfjZTggNZAav-g-I"

export const supabase = createClient(supabaseUrl, anon); 
