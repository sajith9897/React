import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {

  const name = "Sajith";
  const age = 21;
  const isStudent = true;

  const favoriteHobbies = ["Coding", "Video Editing", "Gym"];

  const headingColor = "lightblue";

  // Hobbies using for loop

  let hobbiesList = [];

  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesList.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

  // Button click function

  function showEnthusiasm() {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";

    document.getElementById("heading").style.backgroundColor =
      headingColor;
  }

  return (
    <div className="container mt-5">

      <h1 id="heading" className="text-center p-3 rounded">
        Personal Information
      </h1>

      <div className="card shadow p-4 mt-4">

        <h3 className="text-primary">Personal Details</h3>

        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>Student: {String(isStudent)}</p>

        <hr />

        <h4>Hobbies</h4>

        <ul>
          {hobbiesList}
        </ul>

        <h4>Hobbies</h4>

        <ul>
          {favoriteHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>

        <button
          className="btn btn-primary"
          onClick={showEnthusiasm}
        >
          Show Enthusiasm
        </button>

        <p id="message" className="text-center mt-3 fw-bold">
          Click the button to see my enthusiasm!
        </p>

      </div>

    </div>
  );
}

export default App;