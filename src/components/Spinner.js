import loading from "./loading.gif"; // apna gif ka path

const spinner = ({ darkMode }) => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "65vh",
        backgroundColor: darkMode ? "rgba(18, 18, 18, 1)" : "",
      }}
    >
      <img src={loading} alt="Loading..."/>
    </div>
  );
};

export default spinner;

