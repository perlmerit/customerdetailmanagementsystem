"use client";
import React from "react";
import { supabase } from "../Lib/supabase";
import { useState } from "react";
import CustomerTable from "../components/Customer";

const Customer = () => {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("Customer").insert([{ Name, Email }]);
    if (error) {
      alert(error.message);
      return;
    }
    setName("");
    setEmail("");
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <div className="bg-gray-500 pb-20 pl-80 w-[100%]">
          <h1 className="pt-4 text-2xl text-white">Customer</h1>
          <div>
            <p className="mt-6 text-white ">Name</p>
            <input
              type="text"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your Full Name"
              required
              className="w-100 p-4 bg-blue-700 text-white placeholder-white mb-4"
            />
          </div>
          <div>
            <p className="text-white">Email</p>
            <input
              type="text"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter you Email"
              required
              className="w-100 p-4 bg-blue-700 text-white placeholder-white"
            />
          </div>
          <div className="pt-4 ">
            <button
              type="submit"
              className="bg-blue-700 pt-4 pb-4 text-2xl text-white w-50 "
            >
              Submit
            </button>
          </div>
        </div>
      </form>
      <CustomerTable />
    </main>
  );
};

export default Customer;
