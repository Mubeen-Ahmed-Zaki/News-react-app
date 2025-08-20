import React from "react";

const SelectDate = (props) => {
    
  const handleDateChange = (e) => {
    props.onDateChange(e.target.value); // parent ko date bhejna
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <form className="mx-lg-2 my-2 my-lg-0 w-75 w-sm-50">
      <input
        type="date"
        className="form-control"
        value={props.selectedDate}   // state se control hoga
        onChange={handleDateChange}  // function call
        style={{ width: "145px" }}
      />
    </form>
  );
};

export default SelectDate;
