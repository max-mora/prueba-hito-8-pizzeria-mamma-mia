import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const Profile = () => {
  const { email, token, getProfile, logout } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      getProfile();
    }
  }, [token]);

  return (
    <div className="container my-5 text-center">
      <h2>Perfil</h2>
      <p>Email: {email}</p>
      <button className="btn btn-dark" onClick={logout}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default Profile;



