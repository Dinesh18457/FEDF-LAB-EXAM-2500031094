import React, { useEffect, useState } from "react";
import "./ApiDemo.css";

export default function ApiDemo()
{
    const [data,setData] = useState([]);
    const [error,setError] = useState("");

    useEffect(() => {

        fetch("https://dummy-json.mock.beeceptor.com/companies")
        .then((response)=>response.json())
        .then((data)=>setData(data))
        .catch((err)=>setError(err.message));

    }, []);

  return (
    <div className="api-demo">

        <h2>API Demo</h2>

        {
            error ? <b className="status">{error}</b> :
            data.length === 0 ?
            <b className="status">Loading...</b> :

        <table>

            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Country</th>
                <th>Industry</th>
                <th>CEO</th>
            </tr>

            {
                data.map((company,index)=>(
                <tr key={index}>
                    <td>{company.id}</td>
                    <td>{company.name}</td>
                    <td>{company.country}</td>
                    <td>{company.industry}</td>
                    <td>{company.ceoName}</td>
                </tr>
                ))
            }

        </table>
        }

    </div>
  )
}