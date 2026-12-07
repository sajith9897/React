import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import photo from "./images/photo.jpg";

function App() {

  let userName = "Sajith";

  console.log("React app started");

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">

      <div className="card shadow p-4 text-center">

        <h2 style={{ color: "darkblue", fontWeight: "bold" }}>
          Welcome to React Learning, {userName}
        </h2>

        <div className="d-flex justify-content-center flex-wrap gap-3 my-4">

          <img
            src={photo}
            alt="Internal"
            className="img-fluid rounded"
            style={{ width: "200px" }}
          />

          <img
            src="https://i.pinimg.com/736x/e8/f1/0a/e8f10a99beeebce2ea5144c634c79660.jpg"
            alt="External"
            className="img-fluid rounded"
            style={{ width: "200px" }}
          />

        </div>

        <p className="text-secondary fs-5">
          This is your first card with images and styles!
        </p>

      </div>

    </div>
  );
}

export default App;