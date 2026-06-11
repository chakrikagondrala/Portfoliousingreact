import React from "react";

function Education() {
  return (
    <div
      id="education"
      className="bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300"
    >
      <h2 className="text-xl font-bold border-b-2 border-blue-300 pb-2 mb-4">
        Educational Qualification
      </h2>

      <table className="w-full border border-gray-400 text-sm text-center">
        <thead className="bg-blue-200">
          <tr>
            <th className="border border-gray-400 p-2">S.No</th>
            <th className="border border-gray-400 p-2">Qualification</th>
            <th className="border border-gray-400 p-2">Institution</th>
            <th className="border border-gray-400 p-2">Board / University</th>
            <th className="border border-gray-400 p-2">Year</th>
            <th className="border border-gray-400 p-2">Percentage / CGPA</th>
          </tr>
        </thead>

        <tbody>
          <tr className="hover:bg-blue-100 transition">
            <td className="border p-2">1</td>
            <td className="border p-2">B.Tech</td>
            <td className="border p-2">K.L University</td>
            <td className="border p-2">University</td>
            <td className="border p-2">2029</td>
            <td className="border p-2">Pursuing</td>
          </tr>

          <tr className="hover:bg-blue-100 transition">
            <td className="border p-2">2</td>
            <td className="border p-2">Intermediate</td>
            <td className="border p-2">Sri Chaitanya Junior College</td>
            <td className="border p-2">State Board</td>
            <td className="border p-2">2025</td>
            <td className="border p-2">85%</td>
          </tr>

          <tr className="hover:bg-blue-100 transition">
            <td className="border p-2">3</td>
            <td className="border p-2">School</td>
            <td className="border p-2">Ganges Valley School</td>
            <td className="border p-2">Central Board</td>
            <td className="border p-2">2023</td>
            <td className="border p-2">80%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Education;