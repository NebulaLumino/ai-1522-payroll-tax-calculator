import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { employeeName, payPeriod, payRate, hoursWorked, salary, federalFilingStatus, federalAllowances, state, stateAllowances, isExempt, federalUnemploymentRate, stateUnemploymentRate, retirement401k, healthInsurance, otherDeductions, year } = await req.json();

    const prompt = `You are an expert payroll accountant and compliance specialist. Generate a comprehensive payroll tax calculation and pay stub.

**Employee:** ${employeeName || "N/A"}
**Pay Period:** ${payPeriod || "Bi-weekly"}
**Year:** ${year || "2025"}
${isExempt ? "**Status: Exempt** (no overtime)" : "**Status: Non-Exempt** (overtime eligible)"}
${hoursWorked ? `Hours Worked: ${hoursWorked}` : ""}
${payRate ? `Hourly Rate: $${payRate}/hr` : ""}
${salary ? `Annual Salary: $${Number(salary).toLocaleString()}` : ""}

**Federal Withholding:**
- Filing Status: ${federalFilingStatus || "Single"}
- Allowances: ${federalAllowances || 0}

**State:** ${state || "CA"}
**State Allowances:** ${stateAllowances || 0}

**Pre-Tax Deductions:**
- 401(k) Contribution: ${retirement401k ? `$${Number(retirement401k).toLocaleString()}` : "$0"}
- Health Insurance: ${healthInsurance ? `$${Number(healthInsurance).toLocaleString()}` : "$0"}

**Other Deductions:** ${otherDeductions || "None"}

**Unemployment Tax Rates:**
- Federal FUTA: ${federalUnemploymentRate || "0.8"}% (employer)
- State SUTA: ${stateUnemploymentRate || "3.4"}% (employer)

Generate a comprehensive payroll report including:
1. **Gross Pay Calculation** - regular hours × rate + overtime + bonuses + commissions
2. **Pre-Tax Deductions** - 401k, HSA, health insurance, cafeteria plan deductions
3. **Federal Income Tax Withholding** - using ${federalFilingStatus || "Single"} filing status, ${federalAllowances || 0} allowances (W-4 methodology)
4. **FICA Taxes** - Social Security (6.2% up to wage base) and Medicare (1.45% + 0.9% additional for high earners)
5. **State Income Tax Withholding** - for ${state || "CA"} with ${stateAllowances || 0} allowances
6. **State Disability Insurance (SDI)** - if applicable for ${state || "CA"}
7. **Other Post-Tax Deductions** - garnishments, union dues, charitable contributions
8. **Net Pay Calculation** - itemized step-by-step
9. **Employer-Side Payroll Costs** - FUTA, SUTA, workers' comp estimate
10. **Pay Stub Format** - detailed pay stub showing earnings, taxes, deductions, and net pay

Format as clean markdown with tables and dollar amounts. Include actual calculation steps.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2500 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
