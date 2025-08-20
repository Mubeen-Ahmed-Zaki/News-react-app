import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ onSearch }) => {
  const [show, setShow] = useState(false);
  const [query, setQuery] = useState("");

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
      window.scrollTo({ top: 0, behavior: "smooth" });
      handleClose();
    }
  };

  return (
    <>
      <Button variant="outline-light" onClick={handleShow} className="d-flex align-items-center">
        <FiSearch size={18} style={{ height: "25px" }} />
      </Button>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>Search</Modal.Title>
        </Modal.Header>

        <Modal.Body className="bg-dark text-white">
          <form onSubmit={handleSubmit} className="flex-grow-1 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <button
            type="button"
            className="btn btn-outline-success d-flex ms-auto"
            onClick={handleSubmit}
          >
            Search
          </button>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default SearchBar;