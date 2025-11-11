import { SupabaseAuthClient } from "@supabase/supabase-js/dist/module/lib/SupabaseAuthClient";
import { supabase } from "../supabaseCliente";

export async function signUpWithGoogle(user) {
    const {data, error} = await supabase.auth.signUpWithGoogle({user.email, user.password}); 
    if(error ) throw error; 
    return data; 
}

export async function signInWithGoogle() {
    const {data, error} = await supabase.auth.signInWithOAuth({
    provider: "google", 
    }); 
    if(error ) throw error; 
    return data; 

}


export async function signOut() {
    const {data, error} = await supabase.auth.signOut(); 
    if(error) throw error; 
     return data; 
}

export async function getUser() {
    const {data, error} = await supabase.auth.getUser(); 
    if(error) throw error; 
    return data.user; 
}

export async function deleteUser(user) {
    const {data, error} = await supabase.auth.deleteUser(); 
    if(error) throw error; 
    return data; 
}