import './create.css';
import { useState } from "react";
import { Modal } from "antd";

function Create({ isModalOpen, setIsModalOpen, onSuccess }) {
  const [value, setValue] = useState({
    id: '',
    name: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    let b = localStorage.getItem("object");
    b = b ? JSON.parse(b) : [];
    const newId = b.length > 0 ? b[b.length - 1].id + 1 : 1;
    const newValue = { ...value, id: newId };
    b.push(newValue);
    localStorage.setItem("object", JSON.stringify(b));
    setValue({ id: '', name: '', email: '' });

    if (onSuccess) onSuccess();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      open={isModalOpen}
      onCancel={handleCancel}
      footer={null}
    >
      <h1>Add a User</h1>
      <form onSubmit={handleSubmit}>
        <div className='mb-2'>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            className='form-control'
            placeholder='Enter Name'
            value={value.name}
            onChange={e => setValue({ ...value, name: e.target.value })}
          />
        </div>
        <div className='mb-2'>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            className='form-control'
            placeholder='Enter Email'
            value={value.email}
            onChange={e => setValue({ ...value, email: e.target.value })}
          />
        </div>
        <button className='btn btn-success btnsub' type="submit">Submit</button>
      </form>
    </Modal>
  );
}

export default Create;
