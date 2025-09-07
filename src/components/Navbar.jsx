const Navbar = ({ setView }) => {
  const total = 0;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <span className="navbar-brand">🍕 Mamma Mía</span>
        <div className="d-flex">
          <button
            className="btn btn-outline-light me-2"
            onClick={() => setView("home")}
          >
            Home
          </button>
          {token ? (
            <>
              <button className="btn btn-outline-light me-2">🔓 Profile</button>
              <button className="btn btn-outline-light me-2">🔒 Logout</button>
            </>
          ) : (
            <>
              <button
                className="btn btn-outline-light me-2"
                onClick={() => setView("login")}
              >
                🔐 Login
              </button>
              <button
                className="btn btn-outline-light me-2"
                onClick={() => setView("register")}
              >
                🔐 Register
              </button>
            </>
          )}
          <button className="btn btn-outline-warning">
            🛒 Total: ${total.toLocaleString()}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
