import React, { useEffect, useState } from "react";
import { supabase } from "../Lib/supabase";

export default function CustomerTable() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, isLoading] = useState(false);
  const [errors, setError] = useState("");

  const getCustomer = async () => {
    const { data, error, status } = await supabase.from("Customer").select("*");

    setCustomers(data);
  };
  const deleteCustomer = async (id: string) => {
    const { data, error, status } = await supabase
      .from("Customer")
      .delete()
      .eq("id", id);
    console.log(data);
  };

  const updateCustomer = async (email: string, name: string, id: string) => {
    const { error } = await supabase
      .from("Customer")
      .update([{ Name: name, Email: email }])
      .eq("id", id);
  };

  const getCustomerById = async (id: string) => {
    const { data, error, status } = await supabase
      .from("Customer")
      .select()
      .eq("id", id);
  };

  useEffect(() => {
    getCustomer();
  }, []);

  return (
    <div className="h-100">
      <table className="">
        <thead className="borber-b-2">
          <tr>
            <th className="border">S/N</th>
            <th className="border">Name</th>
            <th className="border">Email</th>
            <th className="border">Created At</th>
          </tr>
        </thead>
        <tbody>
          {customers &&
            customers.map((customer) => (
              <tr key={customer.id}>
                <td className="border p-8">{customer.id}</td>
                <td className="border p-8">{customer.Name}</td>
                <td className="border p-8">{customer.Email}</td>
                <td className="border p-8">{customer.created_at}</td>
                <td className="border p-8">
                  <div>
                    <button
                      onClick={async () => {
                        await deleteCustomer(customer.id);
                      }}
                    >
                      delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
