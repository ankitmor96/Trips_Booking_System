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

            <div
                className="d-flex justify-content-center align-items-center min-vh-100 bg-light"
                style={{ padding: "20px" }}
            >
                <div
                    className="card shadow-lg border-0 rounded-4 p-4"
                    style={{ width: "100%", maxWidth: "420px" }}
                >
                    <div className="card-body">

                        <h2 className="text-center fw-bold mb-4">
                            {isLogin ? "Login" : "Signup"}
                        </h2>

                        {loding && <Loader />}

                        <form onSubmit={handleSubmit}>

                            <label className="form-label fw-semibold">
                                Email
                            </label>

                            <input
                                type="email"
                                className="form-control mb-3"
                                placeholder="Enter email"
                                value={auth.Email}
                                onChange={(e) => handleChange("Email", e)}
                            />

                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control mb-4"
                                placeholder="Enter password"
                                value={auth.Password}
                                onChange={(e) => handleChange("Password", e)}
                            />

                            <button
                                type="submit"
                                className="btn btn-primary w-100 mb-3"
                            >
                                {isLogin ? "Login" : "Signup"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-danger w-100 mb-3"
                                onClick={handleWithGoogle}
                            >
                                Continue With Google
                            </button>

                            <button
                                type="button"
                                className="btn btn-link w-100 text-decoration-none"
                                onClick={() => setLogin(!isLogin)}
                            >
                                {isLogin
                                    ? "New user? Signup"
                                    : "Already user? Login"}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </>
    )


};

export default Auth;