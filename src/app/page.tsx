"use client";
import { useState } from "react";

const PAY_PERIODS = ["Weekly", "Bi-weekly", "Semi-monthly", "Monthly", "Quarterly"];
const FILING_STATUSES = ["Single", "Married Filing Jointly", "Married Filing Separately", "Head of Household"];
const STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"];

export default function PayrollTaxCalculatorPage() {
  const [employeeName, setEmployeeName] = useState("");
  const [payPeriod, setPayPeriod] = useState("Bi-weekly");
  const [year, setYear] = useState("2025");
  const [isExempt, setIsExempt] = useState(false);
  const [hoursWorked, setHoursWorked] = useState("");
  const [payRate, setPayRate] = useState("");
  const [salary, setSalary] = useState("");
  const [federalFilingStatus, setFederalFilingStatus] = useState("Single");
  const [federalAllowances, setFederalAllowances] = useState("0");
  const [state, setState] = useState("CA");
  const [stateAllowances, setStateAllowances] = useState("0");
  const [retirement401k, setRetirement401k] = useState("");
  const [healthInsurance, setHealthInsurance] = useState("");
  const [otherDeductions, setOtherDeductions] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeName, payPeriod, year, isExempt, hoursWorked, payRate, salary, federalFilingStatus, federalAllowances, state, stateAllowances, retirement401k, healthInsurance, otherDeductions }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating payroll calculation."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(330deg, 70%, 55%)" }}>AI Payroll Tax Calculator</h1>
          <p className="text-gray-400">Calculate payroll taxes, withholdings, and generate pay stubs</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Employee Info</h2>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Employee Name</label>
                  <input value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} placeholder="Jane Doe" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Pay Period</label>
                  <select value={payPeriod} onChange={(e) => setPayPeriod(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {PAY_PERIODS.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Tax Year</label>
                  <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {["2025","2024","2023"].map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Exempt from OT?</label>
                  <select value={isExempt ? "Exempt" : "Non-Exempt"} onChange={(e) => setIsExempt(e.target.value === "Exempt")} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Non-Exempt</option><option>Exempt</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Hourly Rate ($)</label>
                  <input type="number" value={payRate} onChange={(e) => setPayRate(e.target.value)} placeholder="35" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Hours Worked</label>
                  <input type="number" value={hoursWorked} onChange={(e) => setHoursWorked(e.target.value)} placeholder="80" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Annual Salary ($) — if salaried</label>
                  <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="85000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Tax Withholding</h2>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Federal Filing Status</label>
                  <select value={federalFilingStatus} onChange={(e) => setFederalFilingStatus(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {FILING_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Federal Allowances (W-4)</label>
                  <input type="number" value={federalAllowances} onChange={(e) => setFederalAllowances(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">State</label>
                  <select value={state} onChange={(e) => setState(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">State Allowances</label>
                  <input type="number" value={stateAllowances} onChange={(e) => setStateAllowances(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Pre-Tax Deductions (per pay period)</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">401(k) Contribution ($)</label>
                  <input type="number" value={retirement401k} onChange={(e) => setRetirement401k(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Health Insurance ($)</label>
                  <input type="number" value={healthInsurance} onChange={(e) => setHealthInsurance(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
              <div className="mt-2">
                <label className="text-xs text-gray-400 uppercase tracking-wide">Other Deductions</label>
                <input value={otherDeductions} onChange={(e) => setOtherDeductions(e.target.value)} placeholder="Garnishments, union dues, etc." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(330deg, 70%, 55%)" }}>
              {loading ? "Calculating..." : "Calculate Payroll"}
            </button>
          </div>

          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Pay Stub & Tax Breakdown</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your payroll calculation will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
