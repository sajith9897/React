function Contact() {

  const headingColor = "lightblue";

  function showEnthusiasm() {

    document.getElementById("message").innerText =
      "Hello from React! I love this page!";

    document.getElementById("heading").style.backgroundColor =
      headingColor;
  }

  return (
    <div className="container mt-5">

      <div className="card p-4 mb-4 shadow text-center">

        <h1 id="heading" className="p-3 rounded">
          This is the Contact Page
        </h1>

        <button
          className="btn btn-primary mt-3"
          onClick={showEnthusiasm}
        >
          Show Enthusiasm
        </button>

        <p id="message" className="mt-3">
          Click the button to see my enthusiasm!
        </p>

      </div>

    </div>
  );
}

export default Contact;