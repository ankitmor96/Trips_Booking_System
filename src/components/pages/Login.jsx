import { useState } from "react"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { firebaseAuth, googleAuthProvider } from "../../config/firebase.js"
import { useNavigate } from "react-router-dom";
import Loader from "../ui/Loder.jsx";


const Auth = () => {

    const navigate = useNavigate();

    const [isLogin, setLogin] = useState(true);

    const [loding, setLoding] = useState(false);

    

    const [auth, setAuth] = useState({
        Email: "",
        Password: ""
    });

    const [user, setUser] = useState("");

    const handleChange = (field, e) => {
        setAuth((p) => {
            return {
                ...p,
                [field]: e.target.value,
            }
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoding(true);
        

        try {
            if (isLogin) {
                const result = await signInWithEmailAndPassword(
                    firebaseAuth,
                    auth.Email,
                    auth.Password
                )

                console.log("result", result);

                setUser(result.user.email);

                navigate("/trips");

            } else {
                const result = await createUserWithEmailAndPassword(
                    firebaseAuth,
                    auth.Email,
                    auth.Password
                )

                console.log("result", result);

                setUser(result.user.email);

                navigate("/trips");

            }

        } catch (error) {

            console.log(error.message);

        } finally {
            setLoding(false);
        }

    };

    const handleWithGoogle = async () => {

        setLoding(true);

        const result = await signInWithPopup(
            firebaseAuth,
            googleAuthProvider
        )

        setUser(result.user.email);

        navigate("/trips");

    };


    return (
        <>

            <h1>{loding && <Loader />}</h1>

            <h1>{isLogin ? "login" : "signup"}</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="Email">Email : </label>
                <input
                    type="email"
                    placeholder="enter email"
                    value={auth.Email}
                    onChange={(e) => handleChange("Email", e)}
                />
                <br />
                <br />
                <label htmlFor="Password">Password : </label>
                <input
                    type="password"
                    placeholder="enter Password"
                    value={auth.Password}
                    onChange={(e) => handleChange("Password", e)}
                />
                <br />
                <br />

                <button type="submit">{isLogin ? "login" : "signup"}</button>


                <button type="button" onClick={() => handleWithGoogle()}>Continue With Google</button>

                <button onClick={() => setLogin(!isLogin)}>{isLogin ? "new user signup" : "alredy user ? login"}</button>


            </form>
        </>
    )


};

export default Auth;