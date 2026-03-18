import { useEffect, useState } from "react";
import UseDet from "./useDet";

const UseDetProvider = ({ children }) => {
  const [data, setData] = useState({
    user: "",
    mob: "",
    mail: "",
    dob: "",
    unversity: "",
    institution: "",
    percentage: "",
    graduation: "",
  });
  console.log(data, "data 23");
  function update(k, v) {
    console.log("in context ", k, v);
    setData({ ...data, [k]: v });
    // setData({ user: "hello", mob: "986789" });
    console.log("con data ", data);
    // Object.keys(data).map((key) => {
    //   if (key === k) {
    //     setData((prev) => {
    //       prev[k] = v;
    //     });
    //   }
    // });
  }

  return <UseDet.Provider value={{ data, update }}>{children}</UseDet.Provider>;
};

export default UseDetProvider;
