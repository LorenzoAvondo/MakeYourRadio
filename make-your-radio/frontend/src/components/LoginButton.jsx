export default function LoginButton() {
  const login = () => {
    window.location.href = "http://127.0.0.1:5000/login"; // backend login
  };

  return (
    <button onClick={login} className="btn">
      Login con Spotify
    </button>
  );
}
