import { useState } from 'react';
import { accidentData } from './data';

function App() {
  const [selectedCity, setSelectedCity] = useState("All");
  const [maxRoadQuality, setMaxRoadQuality] = useState(100);
  const [minAccidents, setMinAccidents] = useState(0);

  const filteredData = accidentData.filter(item => {
    const cityMatch = selectedCity === "All" || item.city === selectedCity;
    const roadMatch = item.roadQuality <= maxRoadQuality;
    const accidentMatch = item.annualAccidents >= minAccidents;

    return cityMatch && roadMatch && accidentMatch;
  });

  const totalBlackspots = filteredData.length;

  const avgRoadQuality =
    totalBlackspots > 0
      ? Math.round(
          filteredData.reduce(
            (acc, curr) => acc + curr.roadQuality,
            0
          ) / totalBlackspots
        )
      : 0;

  return (
    <div className="min-h-screen p-8 text-gray-800">
      <header className="mb-8 border-b pb-4 border-gray-300">
        <h1 className="text-3xl font-bold text-gray-900">
          Neural City: SafeStreets Prototype
        </h1>

        <p className="text-gray-600 mt-2">
          Correlating Road Quality metrics with public Accident Data.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Sidebar */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 col-span-1">
          <h2 className="text-lg font-semibold mb-4">
            Analysis Parameters
          </h2>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select City
            </label>

            <select
              className="w-full border p-2 rounded bg-gray-50"
              value={selectedCity}
              onChange={(e) =>
                setSelectedCity(e.target.value)
              }
            >
              <option value="All">All Cities</option>
<option value="Jaipur">Jaipur</option>
<option value="Kochi">Kochi</option>
<option value="Thrissur">Thrissur</option>
<option value="Kollam">Kollam</option>
<option value="Kozhikode">Kozhikode</option>
<option value="Thiruvananthapuram">Thiruvananthapuram</option>
<option value="Kannur">Kannur</option>
<option value="Kanpur">Kanpur</option>
<option value="Vijayawada">Vijayawada</option>
<option value="Lucknow">Lucknow</option>
<option value="Prayagraj">Prayagraj</option>
<option value="Vishakhapatnam">Vishakhapatnam</option>
<option value="Nagpur">Nagpur</option>
<option value="Kolkata">Kolkata</option>
<option value="Raipur">Raipur</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Road Quality Score: {maxRoadQuality}
            </label>

            <input
              type="range"
              min="0"
              max="100"
              value={maxRoadQuality}
              onChange={(e) =>
                setMaxRoadQuality(e.target.value)
              }
              className="w-full"
            />

            <p className="text-xs text-gray-500 mt-1">
              Filter for poor quality roads
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Annual Accidents: {minAccidents}
            </label>

            <input
              type="range"
              min="0"
              max="200"
              value={minAccidents}
              onChange={(e) =>
                setMinAccidents(e.target.value)
              }
              className="w-full"
            />

            <p className="text-xs text-gray-500 mt-1">
              Filter for high accident rates
            </p>
          </div>
        </div>

        {/* Main Area */}
        <div className="col-span-3 space-y-6">

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h3 className="text-red-800 text-sm font-bold uppercase">
                Identified Blackspots
              </h3>

              <p className="text-3xl font-bold text-red-600">
                {totalBlackspots}
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="text-blue-800 text-sm font-bold uppercase">
                Avg Road Quality (Filtered)
              </h3>

              <p className="text-3xl font-bold text-blue-600">
                {avgRoadQuality}
              </p>
            </div>

          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="p-4">City</th>
                  <th className="p-4">Ward / Zone</th>
                  <th className="p-4">NC Road Quality</th>
                  <th className="p-4">Annual Accidents</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>

                {filteredData.length > 0 ? (
                  filteredData.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="p-4 font-medium">
                        {row.city}
                      </td>

                      <td className="p-4">
                        {row.ward}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded text-sm font-bold ${
                            row.roadQuality < 50
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {row.roadQuality}
                        </span>
                      </td>

                      <td className="p-4 font-bold">
                        {row.annualAccidents}
                      </td>

                      <td className="p-4">
                        {row.roadQuality < 50 &&
                        row.annualAccidents > 60 ? (
                          <span className="text-red-600 font-bold flex items-center gap-1">
                            ⚠️ Critical Intervention
                          </span>
                        ) : (
                          <span className="text-gray-500">
                            Monitoring
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="p-8 text-center text-gray-500"
                    >
                      No wards match your current filter criteria.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;