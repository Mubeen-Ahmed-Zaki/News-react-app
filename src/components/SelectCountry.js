import React from "react";

const SelectCountry = (props) => {
  return (
    <form className="w-75 w-lg-50 ms-lg-auto">
      <select
        className="form-select"
        value={props.selectedCountry}
        onChange={(e) => props.onCountryChange(e.target.value)}
      >
        <option value="us">USA</option>
        <option value="gb">United Kingdom</option>
        <option value="in">India</option>
        <option value="pk">Pakistan</option>
        <option value="au">Australia</option>
        <option value="ca">Canada</option>
      </select>
    </form>
  );
}

export default SelectCountry;
