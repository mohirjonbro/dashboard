import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { AiOutlineDelete } from "react-icons/ai";
import { MdEdit } from "react-icons/md";
import { Link } from 'react-router-dom';


const Students = () => {
  const url = "https://691c956b3aaeed735c916984.mockapi.io/students";
  const [students, setStudents] = useState([]);
  const [editData, setEditData] = useState(null);

  console.log(students)

  useEffect(() => {
    axios.get(url)
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`${url}/${id}`)
      .then(() => {
        setStudents(students.filter(s => s.id !== id));
      })
      .catch(err => console.log(err));
  };

  const handleUpdate = () => {
    axios.put(`${url}/${editData.id}`, editData)
      .then(res => {
        setStudents(students.map(s => (s.id === editData.id ? res.data : s)));
        setEditData(null);
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="w-full p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Student List</h1>
       <Link to="/">
        <button className="bg-yellow-400 text-white px-4 py-2 rounded-lg">
          Add new student
        </button></Link>
      </div>

      <hr className="mb-4" />

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-yellow-400 text-left text-black-700">
              <th className="py-3 px-4">Img</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4">Enroll Number</th>
              <th className="py-3 px-4">Date of admission</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b">

                <td className="py-2 px-4">
                  <img src={s.image || "..."} className="w-12 h-12 rounded-full object-cover" />

                </td>

                {editData?.id === s.id ? (
                  <>
                    <td className="py-2 px-4">
                      <input type="text" className="border p-1 w-full" value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} />
                    </td>

                    <td className="py-2 px-4">
                      <input type="email" className="border p-1 w-full" value={editData.email}  onChange={e => setEditData({ ...editData, email: e.target.value })} />
                    </td>

                    <td className="py-2 px-4">
                      <input type="text" className="border p-1 w-full"  value={editData.phone} onChange={e => setEditData({ ...editData, phone: e.target.value })} />
                    </td>

                    <td className="py-2 px-4">
                      <input type="text" className="border p-1 w-full"  value={editData.enrollNumber}  onChange={e => setEditData({ ...editData, enrollNumber: e.target.value })} />
                    </td>

                    <td className="py-2 px-4">
                      <input type="date"  className="border p-1 w-full" value={editData.date} onChange={e => setEditData({ ...editData, date: e.target.value })} />
                    </td>

                    <td className="py-2 px-4 flex gap-3">
                      <button onClick={handleUpdate} className="px-3 py-1 bg-green-500 text-white rounded">
                        Save
                      </button>

                      <button onClick={() => setEditData(null)}
                        className="px-3 py-1 bg-gray-400 text-white rounded">
                        Cancel
                      </button>
                    </td>
                  </>

                ) : (
                  <>
                    <td className="py-2 px-4">{s.name}</td>
                    <td className="py-2 px-4">{s.email}</td>
                    <td className="py-2 px-4">{s.phone}</td>
                    <td className="py-2 px-4">{s.enrollNumber}</td>
                    <td className="py-2 px-4">{s.date}</td>

                    <td className="py-2 px-4 flex gap-3">
                      <button className="text-yellow-400" onClick={() => setEditData(s)}>
                        <MdEdit size={20} />
                      </button>

                      <button className="text-yellow-400"
                        onClick={() => handleDelete(s.id)}>
                        <AiOutlineDelete size={22} />
                      </button>
                    </td>
                  </>
                )}

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Students;