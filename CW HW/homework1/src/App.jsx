import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import photo from "./images/photo.jpg";

function App() {

  let personName = "Sajith";
  let description = "Python Full Stack Developer and Video Editor";

  let cardStyle = {
    border: "2px solid #d1d5db",
    padding: "30px",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    width: "450px"
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">

      <div className="text-center shadow" style={cardStyle}>

        <img
          src={photo}
          alt="Profile"
          className="img-fluid rounded-circle profile-img"
        />

        <h2 className="mt-3 text-primary">
          {personName}
        </h2>

        <p className="text-secondary">
          {description}
        </p>

        <hr />

        <img
          src="https://i.pinimg.com/736x/53/73/78/53737884120e9f546c1be64bf03f12f2.jpg"
          alt="External"
          className="img-fluid rounded external-img"
        />

      </div>

    </div>
  );
}

export default App;