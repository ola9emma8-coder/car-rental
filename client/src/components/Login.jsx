import { useState } from "react"
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

export default function Login(){

   const {setShowLogin, axios, setToken, navigate} = useAppContext()

    const [state, setState] = useState("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

     const passwordError =
    state === "register" && password.length > 0 && password.length < 8
        ? "Password must be at least 8 characters"
        : "";

    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();
            const {data} = await axios.post(`api/user/${state}`, {name, email, password});
            if(passwordError) {
                return;
            }
            if(data.success){
                navigate("/")
                setToken(data.token)
                localStorage.setItem("token", data.token);
                setShowLogin(false);
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
        
    }

    return(
        <div onClick={() => setShowLogin(false)} 
        className="fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center
        text-sm text-gray-600 bg-black/50">
           <form onSubmit={onSubmitHandler} onClick={(e) => e.stopPropagation()} 
           className="bg-white rounded-lg shadow-xl block m-auto
           text-sm text-gray-500 border border-gray-200 p-8 py-12 w-80 sm:w-88">
    <p class="text-2xl font-medium text-center">
        <span className="text-primary">User</span> 
         {state === "login" ? "Login" : "Sign Up"}
    </p>

     {state === "register" && (
        <div className="w-full">
            <p>Name</p>
            <input value={name} onChange={(e) => setName(e.target.value)}
        type="text" placeholder="type here" required
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" />
        </div>
     )}

    <div class="mt-4">
        <label className="block">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)}
        type="email" placeholder="type here" required
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" />
    </div>

    <div class="mt-4">
        <label className="block">Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)}
        type="password" placeholder="type here" required
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" />
    </div>

    {state === "register" ? (
      <p class="mt-4">
        Already have an account?
        <span onClick={() => setState("login")} className="text-primary cursor-pointer">click here</span>
    </p>
    ) : (
       <p class="mt-4">
        Create an account?
        <span onClick={() => setState("register")} className="text-primary cursor-pointer">click here</span>
    </p>
    )}
  
     {passwordError && (
    <p className="text-red-400 text-center text-sm mt-2">{passwordError}</p>
)}


    <button type="submit" 
    className="bg-primary hover:bg-blue-800 transition-all duration-300 ease-in-out
     text-white w-full py-2 rounded-md mt-4 cursor-pointer">
        {state === "register" ? "Create Account" : "Login"}
    </button>
</form>
        </div>
    )
}