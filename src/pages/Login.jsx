import { signInWithGoogle, signOut, getUser } from "../services/AuthService";

export default function Login() {

return (
<div>
<button onClick={signInWithGoogle}>Login con Google</button>
<button onClick={signOut}>Cerrar sesión</button>
</div>


)


}