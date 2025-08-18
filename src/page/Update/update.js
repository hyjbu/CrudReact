import React, { useState, useEffect } from "react";
import { Modal } from "antd";
import "./update.css";

function Update({ id, isModalOpen1, setIsModalOpen1, onSuccess1 }) {
  const [userData, setUserData] = useState({ name: "", email: "" });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("object")) || [];
    const user = users.find(u => u.id === parseInt(id));
    if (user) {
      setUserData(user); 
    }
  }, [id]); 

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("object")) || [];
    users = users.map(user =>
      user.id === parseInt(id) ? { ...user, ...userData } : user
    );
    localStorage.setItem("object", JSON.stringify(users));
    setIsModalOpen1(false);
    if (onSuccess1) onSuccess1();
  };

  const handleCancel = () => {
    setIsModalOpen1(false);
  };

  return (
    <Modal
      open={isModalOpen1}
      onCancel={handleCancel}
      footer={null}
    >
      <h1>Update User</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Enter Name"
            value={userData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter Email"
            value={userData.email}
            onChange={handleChange}
            required
          />
        </div>
        <button className="btn btn-success btnsub" type="submit">
          Submit
        </button>
      </form>
    </Modal>
  );
}

export default Update;
