import { Link, useNavigate } from "react-router-dom";

function Home() {

  const students = ["Alexa", "Rahul", "Riya", "Vishnu"];

  const navigate = useNavigate();

  function defaultStudent() {
    navigate("/student/Riya");
  }

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h1 className="text-center text-primary mb-4">
          Student List
        </h1>

        <ul className="list-group">

          {students.map((student, index) => (
            <li key={index} className="list-group-item">

              <Link to={`/student/${student}`}>
                {student}
              </Link>

            </li>
          ))}

        </ul>

        <button
          className="btn btn-primary mt-4"
          onClick={defaultStudent}
        >
          Go to Riya
        </button>

      </div>

    </div>
  );
}

export default Home;