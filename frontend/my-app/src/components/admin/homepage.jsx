import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext} from "../contexts/createcontext";
import axios from "axios";
import Cookies from "js-cookie";


function AdminHomepage(){
 const navigate=useNavigate();

const [products, setProducts] = useState([]);
const [orders,setOrders]=useState([])
const[totalsells,settotalsells]=useState(0)



return(



    <>
    <p>dsadas</p>
    <UsersInfo/>
    </>
    
         
    
   )   

}   



function UsersInfo(){

 const [user_info,setuser_info]=useState([])
 const { logout, user, token } = useContext(AuthContext);
const navigate=useNavigate()
 
  useEffect(() => {
    if (!token) navigate("admin/login");
    
  }, [token, navigate]);

  useEffect(() => {
    const fetchusers = async () => {
      try {
        console.log("token in admin homepage:", token);
        const response = await axios.get("http://localhost:3000/admin/users",{
            headers :{Authorization : `Bearer ${token}`}
        });
        setuser_info(response.data);
console.log(response.data)
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchusers();
  }, []);




    return(
<>

<h1>usehhhgfhg</h1>
{user_info.map((user)=>(
    <p>name:{user.name}</p>
))}
</>

    )
}




export default AdminHomepage