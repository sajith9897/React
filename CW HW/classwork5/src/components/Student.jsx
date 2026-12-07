import { useParams, Link } from "react-router-dom";

function Student() {

  const { name } = useParams();

  return (
    <div className="container mt-5">

      <div className="card shadow p-5 text-center">

        <h1 className="text-success">
          Welcome, {name}!
        </h1>

        <Link to="/" className="btn btn-primary mt-4">
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default Student;