import React from 'react'


export default function EmployeeList({ employees = [], onRemove }) {
if (employees.length === 0) return <div>No employees registered yet.</div>


return (
<div className="employee-list">
<table>
<thead>
<tr>
<th>#</th>
<th>Name</th>
<th>Username</th>
<th>Expected Salary (₹)</th>
<th />
</tr>
</thead>
<tbody>
{employees.map((e, idx) => (
<tr key={e.id}>
<td>{idx + 1}</td>
<td>{e.name}</td>
<td>{e.username}</td>
<td>{Number(e.expectedSalary).toLocaleString('en-IN')}</td>
<td>
<button onClick={() => onRemove(e.id)} className="danger">Remove</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
)
}