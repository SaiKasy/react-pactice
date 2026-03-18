import { useContext } from "react";
import "../customStyles.css";
import { useNavigate } from "react-router-dom";
import UseDet from "../context/useDet";

const Education = () => {
  const { data, update } = useContext(UseDet);
  console.log("data at edu", data);
  const navigate = useNavigate();
  function handleRoute(e) {
    e.preventDefault();
    navigate(-1);
  }
  function handleblur(e) {
    // e.preventDefault();
    update(e.target.name, e.target.value);
    console.log("at out ", e.target.name);
    // console.log(Object.keys(data));
  }

  const handleDisabled = () => {
    if (data.unversity === "" || data.institution === "") {
      return true;
    }
    return false;
  };

  function handleSubmit(e) {
    e.preventDefault();
    // const date = new Date();
    console.log("i am at fun", data);
    alert("the data is " + JSON.stringify(data));
    // alert("data is " + typeof data);
  }

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // const det = { ter: 5 };
  //   console.log("i am at fun", data);
  //   alert(JSON.stringify(data));
  // };
  // console.log("data at after fun ", data);
  return (
    <div className="bg-gray-200 h-screen p-10">
      <div className="mb-3">
        <h1 className="text-center">UG Details</h1>
        <form onSubmit={handleSubmit}>
          <div className="mx-5 p-5 items-center grid grid-cols-3 grid-rows-2">
            <div className="p-2 m-2 w-full">
              <label>
                University<span className="text-red-500">* </span>:{" "}
              </label>
              <input
                 type="text"
                 className="md:w-fit lg:w-full bg-white custom-input"
                name="unversity"
                onBlur={(e) => {
                  handleblur(e);
                }}
              />
            </div>
            <div className="p-2 m-2">
              <label>
                Institution<span className="text-red-500">* </span>:{" "}
              </label>
              <input
                 type="text"
                 className="md:w-fit lg:w-full bg-white custom-input"
                name="institution"
                onBlur={(e) => {
                  handleblur(e);
                }}
              />
            </div>
            <div className="p-2 m-2">
              <label>
                Percentage<span className="text-red-500">* </span>:{" "}
              </label>
              <input
                 type="number"
                 className="md:w-fit lg:w-full bg-white custom-input"
                min="0"
                max="100"
                step="0.1"
                name="percentage"
                onBlur={(e) => {
                  handleblur(e);
                }}
                required
              />
            </div>
            <div className="p-2 m-2">
              <label>
                Year of graduation<span className="text-red-500">* </span>:{" "}
              </label>
              <input
                 type="number"
                 className="md:w-fit lg:w-full bg-white custom-input"
                name="graduation"
                min="1900"
                max="2025"
                onBlur={(e) => {
                  handleblur(e);
                }}
                required
              />
            </div>
            <input
              type="button"
              className="absolute bottom-10 left-10 custom-btn"
              value="prev"
              onClick={handleRoute}
            />
            <input
              type="submit"
              value="submit"
              className="absolute bottom-10 right-10 custom-btn"
              disabled={handleDisabled()}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Education;
