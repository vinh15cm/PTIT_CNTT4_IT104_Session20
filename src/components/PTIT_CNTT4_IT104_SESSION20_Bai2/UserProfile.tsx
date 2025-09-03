import React, { useState } from 'react';

type State = {
  name: string;
  email: string;
};

export default function UserProfile() {
  const [user, setUser] = useState<State>({ name: "", email: "" });
  const [visibility, setVisibility] = useState<boolean>(false); // Khởi tạo false

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVisibility(true); // Hiển thị khi submit
  };

  return (
    <div>
      <h2>Bai 2</h2>
      <form onSubmit={handleSubmit}>
        <h3>Nhap thong tin</h3>
        <input
          type="text"
          name="name"
          placeholder="Nhap ten"
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          name="email"
          placeholder="Nhap email"
          onChange={handleChange}
        />
        <br />
        <button type="submit">Enter</button>
      </form>

      <div style={{ display: visibility ? "block" : "none" }}>
        <br />
        <div>Ten: {user.name}</div>
        <div>Email: {user.email}</div>
      </div>
    </div>
  );
}
