import "./home.css";
import React, { useEffect, useState } from "react";
import Create from "../Create/create";
import Update from "../Update/update";

function Home() {
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    // const localData = localStorage.getItem("object");
    // if (localData) {
    //   setData(JSON.parse(localData));
    // } else {
    async function getData() {
      let a = new Promise((resolve) => {
        resolve("/data/data.json");
      });
      let b = await a;
      fetch(b)
        .then((res) => res.json())
        .then((res2) => {
          localStorage.setItem("object", JSON.stringify(res2));
          setData(res2);
        })
        .catch((err) => console.log("error", err));
    }
    getData();
  }, []);

  const handleDelete = (id) => {
    const newdata = data.filter((u) => u.id !== id);
    localStorage.setItem("object", JSON.stringify(newdata));
    setData(newdata);
  };

  const handleSuccess = () => {
    const updated = JSON.parse(localStorage.getItem("object"));
    setData(updated);
    setIsModalOpen(false);
  };

  const handleUpdateSuccess = () => {
    const updated = JSON.parse(localStorage.getItem("object"));
    setData(updated);
    setIsModalOpen1(false);
  };

  const handleEditClick = (id) => {
    setSelectedUserId(id);
    setIsModalOpen1(true);
  };

  return (
    <>
      <Update
        id={selectedUserId}
        isModalOpen1={isModalOpen1}
        setIsModalOpen1={setIsModalOpen1}
        onSuccess1={handleUpdateSuccess}
      />
      <Create
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        onSuccess={handleSuccess}
      />
      <div className="container">
        <h1>List of Users</h1>
        <div className="form_container">
          <button className="btn" onClick={() => setIsModalOpen(true)}>
            Add +
          </button>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>EMAIL</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {data.map((d, i) => (
                  <tr key={i}>
                    <td>{d.id}</td>
                    <td className="name-column">{d.name}</td>
                    <td>{d.email}</td>
                    <td
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "40px",
                      }}
                    >
                      <button
                        className="edit"
                        onClick={() => handleEditClick(d.id)}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="delete"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
