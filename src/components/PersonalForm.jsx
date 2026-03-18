import { useContext, useEffect } from "react";
import UseDet from "../context/useDet";
import { useNavigate } from "react-router-dom";

function Personalform() {
  const { data, update } = useContext(UseDet);
  console.log(data, update);
  const navigate = useNavigate();
  // const isdisable = data.user === "" && data.mob === "";
  // console.log(isdisable, "disab");

  function handleblur(e) {
    // e.preventDefault();

    update(e.target.name, e.target.value);

    // if (e.target.name === "mob") {
    //   if (e.target.value.length >= 10) {
    //     update(e.target.name, e.target.value);
    //   } else update(e.target.name, "");
    // } else {
    //   update(e.target.name, e.target.value);
    // }

    console.log("at out ", e);
    // console.log(Object.keys(data));
  }
  function handleSubmit(e) {
    e.preventDefault();
    navigate("/education");
  }

  const handleDisabled = () => {
    if (data.user === "" || data.mob === "" || data.mail === "") {
      return true;
    }
    return false;
  };
  console.log("fun call", handleDisabled());
  console.log(data, "data");
  return (
    <div className="bg-gray-200 h-screen p-10">
      <form onSubmit={handleSubmit}>
        {/* <form> */}
        <div className="text-center mb-3">Personal Details Form</div>
        <div className="mx-5 p-5 items-center grid grid-cols-3 grid-rows-2">
          {/* <div className="flex justify-center"></div> */}
          <div className="p-2 m-2">
            <label>
              Full Name<span className="text-red-500">* </span>:{" "}
            </label>
            <input
              className="md:w-fit lg:w-full bg-white custom-input"
              type="text"
              name="user"
              defaultValue={data.user}
              // value={data.user !== "" ? data.user : console.log("enter value")}
              onBlur={(e) => {
                handleblur(e);
              }}
              required
            />
          </div>
          <div className="p-2 m-2">
            <label>
              Mob.No<span className="text-red-500">* </span>:{" "}
            </label>
            <input
              className="md:w-fit lg:w-full bg-white custom-input"
              type="tel"
              maxLength="10"
              pattern="[6-9][0-9]{9}"
              name="mob"
              // title="10 digits phone number"
              defaultValue={data.mob}
              onBlur={(e) => {
                handleblur(e);

                console.log(data);
              }}
              required
            />
          </div>
          <div className="p-2 m-2">
            <label>
              Date of Birth<span className="text-red-500">* </span>:{" "}
            </label>
            <input
              className="md:w-fit lg:w-full bg-white custom-input"
              type="Date"
              name="dob"
              defaultValue={data.dob}
              onBlur={(e) => {
                handleblur(e);

                console.log(data);
              }}
            />
          </div>
          <div className="p-2 m-2">
            <label>
              Email<span className="text-red-500">* </span>:{" "}
            </label>
            <input
              className="md:w-fit lg:w-full bg-white custom-input"
              type="email"
              name="mail"
              defaultValue={data.mail}
              onBlur={(e) => {
                handleblur(e);

                console.log(data);
              }}
            />
          </div>

          <input
            className="absolute bottom-10 right-10 p-3 bg-white custom-btn"
            // type="submit"
            type="submit"
            value="Next"
            // onClick={handleSubmit}
            disabled={handleDisabled()}
          />
        </div>
      </form>
    </div>
  );
}
export default Personalform;
