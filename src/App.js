import React, { useState, useEffect } from "react";
import {
  Users,
  Calendar,
  DollarSign,
  Award,
  Plus,
  Edit2,
  Trash2,
  Search
} from "lucide-react";

const MartialArtsClubApp = () => {
  const [activeTab, setActiveTab] = useState("members");
  const [members, setMembers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [payments, setPayments] = useState([]);
  const [belts, setBelts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Load from browser localStorage (StackBlitz không có window.storage)
  useEffect(() => {
    try {
      const m = localStorage.getItem("members");
      const c = localStorage.getItem("classes");
      const p = localStorage.getItem("payments");
      const b = localStorage.getItem("belts");

      if (m) setMembers(JSON.parse(m));
      if (c) setClasses(JSON.parse(c));
      if (p) setPayments(JSON.parse(p));
      if (b) setBelts(JSON.parse(b));
    } catch {
      console.log("No data");
    }
  }, []);

  const saveData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // CRUD
  const addMember = (v) => {
    const newData = [...members, { ...v, id: Date.now() }];
    setMembers(newData);
    saveData("members", newData);
  };

  const updateMember = (id, v) => {
    const newData = members.map((m) => (m.id === id ? { ...v, id } : m));
    setMembers(newData);
    saveData("members", newData);
  };

  const deleteMember = (id) => {
    const newData = members.filter((m) => m.id !== id);
    setMembers(newData);
    saveData("members", newData);
  };

  const addClass = (v) => {
    const newData = [...classes, { ...v, id: Date.now() }];
    setClasses(newData);
    saveData("classes", newData);
  };

  const updateClass = (id, v) => {
    const newData = classes.map((c) => (c.id === id ? { ...v, id } : c));
    setClasses(newData);
    saveData("classes", newData);
  };

  const deleteClass = (id) => {
    const newData = classes.filter((c) => c.id !== id);
    setClasses(newData);
    saveData("classes", newData);
  };

  const addPayment = (v) => {
    const newData = [...payments, { ...v, id: Date.now() }];
    setPayments(newData);
    saveData("payments", newData);
  };

  const deletePayment = (id) => {
    const newData = payments.filter((p) => p.id !== id);
    setPayments(newData);
    saveData("payments", newData);
  };

  const addBelt = (v) => {
    const newData = [...belts, { ...v, id: Date.now() }];
    setBelts(newData);
    saveData("belts", newData);
  };

  const deleteBelt = (id) => {
    const newData = belts.filter((b) => b.id !== id);
    setBelts(newData);
    saveData("belts", newData);
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.phone.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4 text-red-600">
        🥋 Quản lý CLB Võ Thuật
      </h1>

      {/* Tabs */}
      <div className="flex gap-3 mb-4">
        {[
          { id: "members", label: "Học Viên", icon: Users },
          { id: "classes", label: "Lớp Học", icon: Calendar },
          { id: "payments", label: "Thu Chi", icon: DollarSign },
          { id: "belts", label: "Thăng Đai", icon: Award }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded flex items-center gap-2 ${
              activeTab === t.id
                ? "bg-red-600 text-white"
                : "bg-white border text-gray-600"
            }`}
          >
            <t.icon size={18} />
            {t.label}
          </button>
        ))}
      </div>

      {/* ----- MEMBERS ----- */}
      {activeTab === "members" && (
        <>
          <div className="flex justify-between mb-3">
            <input
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border px-3 py-2 rounded w-1/2"
            />
            <button
              onClick={() => openModal("addMember")}
              className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <Plus size={18} /> Thêm học viên
            </button>
          </div>

          <table className="w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">Họ tên</th>
                <th className="p-2">Tuổi</th>
                <th className="p-2">Đai</th>
                <th className="p-2">Điện thoại</th>
                <th className="p-2">Ngày tham gia</th>
                <th className="p-2">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((m) => (
                <tr key={m.id} className="border-t">
                  <td className="p-2">{m.name}</td>
                  <td className="p-2">{m.age}</td>
                  <td className="p-2">{m.belt}</td>
                  <td className="p-2">{m.phone}</td>
                  <td className="p-2">{m.joinDate}</td>
                  <td className="p-2 flex gap-2">
                    <button
                      onClick={() => openModal("editMember", m)}
                      className="text-blue-600"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => deleteMember(m.id)}
                      className="text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ----- CLASSES ----- */}
      {activeTab === "classes" && (
        <>
          <button
            onClick={() => openModal("addClass")}
            className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 mb-3"
          >
            <Plus size={18} /> Thêm lớp học
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {classes.map((c) => (
              <div className="bg-white p-3 rounded shadow" key={c.id}>
                <h3 className="font-bold">{c.name}</h3>
                <p>⏰ {c.schedule}</p>
                <p>🏋️ {c.instructor}</p>
                <p>👥 {c.students} học viên</p>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => openModal("editClass", c)}
                    className="text-blue-600"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => deleteClass(c.id)}
                    className="text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ----- PAYMENTS ----- */}
      {activeTab === "payments" && (
        <>
          <button
            onClick={() => openModal("addPayment")}
            className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 mb-3"
          >
            <Plus size={18} /> Thêm giao dịch
          </button>

          <table className="w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2">Ngày</th>
                <th className="p-2">Học viên</th>
                <th className="p-2">Loại</th>
                <th className="p-2">Số tiền</th>
                <th className="p-2">Ghi chú</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr className="border-t" key={p.id}>
                  <td className="p-2">{p.date}</td>
                  <td className="p-2">{p.memberName}</td>
                  <td className="p-2">{p.type}</td>
                  <td className="p-2">
                    {Number(p.amount).toLocaleString("vi-VN")}₫
                  </td>
                  <td className="p-2">{p.note}</td>
                  <td className="p-2">
                    <button
                      onClick={() => deletePayment(p.id)}
                      className="text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ----- BELTS ----- */}
      {activeTab === "belts" && (
        <>
          <button
            onClick={() => openModal("addBelt")}
            className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 mb-3"
          >
            <Plus size={18} /> Thêm thăng đai
          </button>

          {belts.map((b) => (
            <div key={b.id} className="bg-white p-3 rounded shadow mb-2">
              <h3 className="font-bold">{b.memberName}</h3>
              <p>
                {b.fromBelt} → {b.toBelt}
              </p>
              <p>📅 {b.date}</p>
              <button
                onClick={() => deleteBelt(b.id)}
                className="text-red-600 mt-2"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </>
      )}

      {showModal && (
        <Modal
          type={modalType}
          item={editingItem}
          members={members}
          onClose={closeModal}
          onSubmit={(data) => {
            if (modalType === "addMember") addMember(data);
            else if (modalType === "editMember")
              updateMember(editingItem.id, data);
            else if (modalType === "addClass") addClass(data);
            else if (modalType === "editClass")
              updateClass(editingItem.id, data);
            else if (modalType === "addPayment") addPayment(data);
            else if (modalType === "addBelt") addBelt(data);
            closeModal();
          }}
        />
      )}
    </div>
  );
};

/* ---------------------------------------------------
   MODAL COMPONENT 
--------------------------------------------------- */
const Modal = ({ type, item, onClose, onSubmit, members }) => {
  const [formData, setFormData] = useState(item || {});

  const handle = (key, val) =>
    setFormData((f) => ({ ...f, [key]: val }));

  const submit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-3">
      <div className="bg-white rounded p-5 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-bold mb-4">
          {type === "addMember" && "Thêm học viên"}
          {type === "editMember" && "Sửa học viên"}
          {type === "addClass" && "Thêm lớp học"}
          {type === "editClass" && "Sửa lớp học"}
          {type === "addPayment" && "Thêm giao dịch"}
          {type === "addBelt" && "Thêm thăng đai"}
        </h2>

        <form onSubmit={submit}>
          {/* MEMBER */}
          {(type === "addMember" || type === "editMember") && (
            <>
              <input
                className="border p-2 w-full mb-2"
                placeholder="Tên"
                value={formData.name || ""}
                onChange={(e) => handle("name", e.target.value)}
              />
              <input
                className="border p-2 w-full mb-2"
                placeholder="Tuổi"
                type="number"
                value={formData.age || ""}
                onChange={(e) => handle("age", e.target.value)}
              />
              <select
                className="border p-2 w-full mb-2"
                value={formData.belt || "Trắng"}
                onChange={(e) => handle("belt", e.target.value)}
              >
                <option>Trắng</option>
                <option>Vàng</option>
                <option>Cam</option>
                <option>Xanh Lá</option>
                <option>Xanh Dương</option>
                <option>Nâu</option>
                <option>Đen</option>
              </select>
              <input
                className="border p-2 w-full mb-2"
                placeholder="Điện thoại"
                value={formData.phone || ""}
                onChange={(e) => handle("phone", e.target.value)}
              />
              <input
                className="border p-2 w-full mb-2"
                type="date"
                value={formData.joinDate || ""}
                onChange={(e) => handle("joinDate", e.target.value)}
              />
            </>
          )}

          {/* CLASS */}
          {(type === "addClass" || type === "editClass") && (
            <>
              <input
                className="border p-2 w-full mb-2"
                placeholder="Tên lớp"
                value={formData.name || ""}
                onChange={(e) => handle("name", e.target.value)}
              />
              <input
                className="border p-2 w-full mb-2"
                placeholder="Lịch học"
                value={formData.schedule || ""}
                onChange={(e) => handle("schedule", e.target.value)}
              />
              <input
                className="border p-2 w-full mb-2"
                placeholder="HLV"
                value={formData.instructor || ""}
                onChange={(e) => handle("instructor", e.target.value)}
              />
              <input
                className="border p-2 w-full mb-2"
                placeholder="Số học viên"
                type="number"
                value={formData.students || ""}
                onChange={(e) => handle("students", e.target.value)}
              />
            </>
          )}

          {/* PAYMENT */}
          {type === "addPayment" && (
            <>
              <input
                className="border p-2 w-full mb-2"
                type="date"
                value={formData.date || ""}
                onChange={(e) => handle("date", e.target.value)}
              />
              <select
                className="border p-2 w-full mb-2"
                value={formData.memberName || ""}
                onChange={(e) => handle("memberName", e.target.value)}
              >
                <option value="">Chọn học viên</option>
                {members.map((m) => (
                  <option key={m.id}>{m.name}</option>
                ))}
              </select>
              <select
                className="border p-2 w-full mb-2"
                value={formData.type || "thu"}
                onChange={(e) => handle("type", e.target.value)}
              >
                <option value="thu">Thu</option>
                <option value="chi">Chi</option>
              </select>
              <input
                className="border p-2 w-full mb-2"
                placeholder="Số tiền"
                type="number"
                value={formData.amount || ""}
                onChange={(e) => handle("amount", e.target.value)}
              />
              <input
                className="border p-2 w-full mb-2"
                placeholder="Ghi chú"
                value={formData.note || ""}
                onChange={(e) => handle("note", e.target.value)}
              />
            </>
          )}

          {/* BELT */}
          {type === "addBelt" && (
            <>
              <select
                className="border p-2 w-full mb-2"
                value={formData.memberName || ""}
                onChange={(e) => handle("memberName", e.target.value)}
              >
                <option value="">Chọn học viên</option>
                {members.map((m) => (
                  <option key={m.id}>{m.name}</option>
                ))}
              </select>

              <select
                className="border p-2 w-full mb-2"
                value={formData.fromBelt || "Trắng"}
                onChange={(e) => handle("fromBelt", e.target.value)}
              >
                <option>Trắng</option>
                <option>Vàng</option>
                <option>Cam</option>
                <option>Xanh Lá</option>
                <option>Xanh Dương</option>
                <option>Nâu</option>
                <option>Đen</option>
              </select>

              <select
                className="border p-2 w-full mb-2"
                value={formData.toBelt || "Vàng"}
                onChange={(e) => handle("toBelt", e.target.value)}
              >
                <option>Trắng</option>
                <option>Vàng</option>
                <option>Cam</option>
                <option>Xanh Lá</option>
                <option>Xanh Dương</option>
                <option>Nâu</option>
                <option>Đen</option>
              </select>

              <input
                className="border p-2 w-full mb-2"
                type="date"
                value={formData.date || ""}
                onChange={(e) => handle("date", e.target.value)}
              />
            </>
          )}

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Hủy
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded">
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MartialArtsClubApp;
