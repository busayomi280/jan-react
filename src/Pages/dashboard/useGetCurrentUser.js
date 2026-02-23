import { useEffect, useState } from "react"
import axiosInstance from "../../Api/Instance"
import { useNavigate } from "react-router-dom";


export const useGetCurrentUser = () => {
    const [currentUser, setCurrentUser] = useState(null)
    const [isloading, setisloading] = useState(true)

  const navigate = useNavigate();

    async function getCurrentUser() {
        setisloading(true)
        try {
            const res = await axiosInstance.get('/auth/get-user')
            console.log(res)
           setCurrentUser(res.data)
        } catch (error) {
            console.log(error)
        }finally{
            setisloading(false)
        }
    }


    useEffect(() => {
        getCurrentUser()
    }, [])


useEffect(() => {
    if (isloading) return;

    if (!currentUser && window.location.pathname.startsWith("/dashboard")) {
        navigate("/auth/signin");
    } else if (currentUser && window.location.pathname.startsWith("/auth")) {
        navigate("/dashboard");
    }
}, [isloading, currentUser, navigate]);

    return{
        currentUser,
        isloading,
        getCurrentUser,
        setCurrentUser
    }

}



// useEffect(() => {
//     // Only navigate when loading is complete
//     if (!isloading) {
//         if (!currentUser) {
//             // No user found, redirect to signin
//             navigate("/auth/signin");
//         } else if (window.location.pathname.startsWith("/auth")) {
//             // User is logged in but on auth pages, redirect to dashboard
//             navigate("/dashboard");
//         }
//     }
// }, [isloading, currentUser, navigate])