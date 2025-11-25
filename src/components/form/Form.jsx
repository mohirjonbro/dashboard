import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../../infoSlice/Infoslice";

const Form = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user)

  const [formData, setFormData] = useState({
    image: "",
    name: "",
    email: "",
    phone: "",
    enroll: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevent) => ({
      ...prevent,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const lastId = users.length > 0 ? users[users.length - 1].id : 0;
    console.log(users);
    
    dispatch(
      addUser({
        id: lastId + 1,
        ...formData,
      })
    );

    setFormData({
      image: "",
      name: "",
      email: "",
      phone: "",
      enroll: "",
      date: "",
    });
  };

  return (
    <div className="flex w-[380px] h-screen justify-center items-center px-4 text-black">
      <div className="w-full bg-[#F2EAE1] p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-semibold mb-4 text-yellow text-center">
          Add Student
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4 grid">

          <input
            type="text"
            name="image"
            placeholder="Image link"
            value={formData.image}
            onChange={handleChange}
            className="p-2 rounded border outline-none"
          />

          <input
            type="text"
            name="name"
            placeholder="Firstname"
            value={formData.name}
            onChange={handleChange}
            className="p-2 rounded border outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="p-2 rounded border outline-none"
          />

          <input
            type="number"
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
            className="p-2 rounded border outline-none"
          />

          <input
            type="number"
            name="enroll"
            placeholder="Enroll number"
            value={formData.enroll}
            onChange={handleChange}
            className="p-2 rounded border outline-none"
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="p-2 rounded border outline-none"
          />

          <button
            type="submit"
            className="w-full py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-medium transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;