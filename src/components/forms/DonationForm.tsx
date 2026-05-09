"use client";

import { useState, FormEvent, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function DonationForm() {
    const searchParams = useSearchParams();
    const initialCampaign = searchParams?.get("campaign");
    const initialFund = searchParams?.get("fund") || "general";

    const [frequency, setFrequency] = useState<"one-off" | "monthly">("one-off");
    const [fund, setFund] = useState(initialCampaign || initialFund);
    const [amount, setAmount] = useState<number>(50);
    const [customAmount, setCustomAmount] = useState<string>("");
    const [coverFees, setCoverFees] = useState(false);

    const presetAmounts = [10, 20, 50, 100];

    // Handle preset amount click
    const handlePresetClick = (val: number) => {
        setAmount(val);
        setCustomAmount("");
    };

    // Handle custom amount input
    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, "");
        setCustomAmount(val);
        if (val) {
            setAmount(parseInt(val, 10));
        } else {
            setAmount(0);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Since Mikhail handles the actual checkout integration, we will simply alert or log for now.
        // We do NOT calculate actual totals or trust client side payment values as per requirements.
        console.log("Proceeding to checkout with:", { frequency, fund, amount, coverFees });
        alert(`Proceeding to secure checkout for £${amount}... (Checkout logic owned by Mikhail)`);
    };

    return (
        <div className="bg-purity-white border border-akhirah-teal/10 shadow-sm p-5 md:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* Frequency Toggle */}
                <div className="flex bg-mercy-mint/40 p-1 border border-akhirah-teal/10 rounded-sm" role="radiogroup" aria-label="Donation frequency">
                    <button
                        type="button"
                        role="radio"
                        aria-checked={frequency === "one-off"}
                        onClick={() => setFrequency("one-off")}
                        className={`flex-1 py-3 text-sm font-bold transition-all rounded-sm ${frequency === "one-off" ? "bg-akhirah-teal text-purity-white shadow-sm" : "text-account-black/60 hover:text-account-black"}`}
                    >
                        One-off
                    </button>
                    <button
                        type="button"
                        role="radio"
                        aria-checked={frequency === "monthly"}
                        onClick={() => setFrequency("monthly")}
                        className={`flex-1 py-3 text-sm font-bold transition-all rounded-sm ${frequency === "monthly" ? "bg-akhirah-teal text-purity-white shadow-sm" : "text-account-black/60 hover:text-account-black"}`}
                    >
                        Monthly
                    </button>
                </div>

                {/* Fund Selection Context */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="fund-select" className="text-sm font-bold text-account-black">
                        What would you like to support?
                    </label>
                    <select
                        id="fund-select"
                        value={fund}
                        onChange={(e) => setFund(e.target.value)}
                        className="w-full px-4 py-3 bg-purity-white border border-gray-200 text-account-black focus:outline-none focus:ring-2 focus:ring-akhirah-teal rounded-sm"
                        aria-label="Select fund or campaign"
                    >
                        {initialCampaign && <option value={initialCampaign}>Campaign: {initialCampaign}</option>}
                        <option value="general">General Fund (Where most needed)</option>
                        <option value="zakat">Zakat (Eligible)</option>
                        <option value="sadaqah">Sadaqah (Voluntary Charity)</option>
                        <option value="sadaqah-jariyah">Sadaqah Jariyah (Ongoing Charity)</option>
                        <option value="water">Clean Water Projects</option>
                        <option value="orphans">Orphan Sponsorship</option>
                    </select>
                </div>

                {/* Amount Selection Block */}
                <div className="flex flex-col gap-4">
                    <label className="text-sm font-bold text-account-black">Choose your amount</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {presetAmounts.map((preset) => (
                            <button
                                key={preset}
                                type="button"
                                onClick={() => handlePresetClick(preset)}
                                className={`py-4 text-lg font-bold transition-colors border-2 rounded-sm ${amount === preset && !customAmount ? "border-akhirah-teal bg-mercy-mint/30 text-akhirah-teal" : "border-gray-100 bg-gray-50 text-account-black/70 hover:border-akhirah-teal/50"}`}
                                aria-pressed={amount === preset && !customAmount}
                            >
                                £{preset}
                            </button>
                        ))}
                    </div>
                    <div className="relative mt-2">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-account-black/50 font-bold">£</span>
                        </div>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={customAmount}
                            onChange={handleCustomAmountChange}
                            placeholder="Other amount"
                            className={`w-full pl-8 pr-4 py-4 bg-purity-white border-2 text-lg font-bold text-account-black focus:outline-none rounded-sm ${customAmount ? "border-akhirah-teal ring-1 ring-akhirah-teal" : "border-gray-200 focus:border-akhirah-teal/50"}`}
                            aria-label="Enter custom donation amount"
                        />
                    </div>
                </div>

                {/* Cover Fees Toggle */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-100 rounded-sm">
                    <div className="flex items-center h-5 mt-0.5">
                        <input
                            id="cover-fees"
                            type="checkbox"
                            checked={coverFees}
                            onChange={(e) => setCoverFees(e.target.checked)}
                            className="w-4 h-4 text-akhirah-teal bg-white border-gray-300 focus:ring-akhirah-teal rounded-sm"
                        />
                    </div>
                    <label htmlFor="cover-fees" className="text-sm text-account-black/75 cursor-pointer leading-tight">
                        <span className="font-bold text-account-black block mb-1">Cover transaction fees</span>
                        I'd like to cover the processing fees so 100% of my donation goes directly to the cause.
                    </label>
                </div>

                {/* Payment Placeholder & Primary CTA */}
                <div className="pt-2">
                    <div className="mb-4 p-4 border border-dashed border-gray-300 bg-gray-50 text-center rounded-sm">
                        <p className="text-sm font-semibold text-gray-500 mb-2">Secure Checkout Integration</p>
                        <p className="text-xs text-gray-400">Payment methods (Credit Card, Bank Transfer) will appear here.</p>
                        <div className="flex justify-center gap-2 mt-3 opacity-40">
                            <div className="h-6 w-10 bg-gray-300 rounded-sm"></div>
                            <div className="h-6 w-10 bg-gray-300 rounded-sm"></div>
                            <div className="h-6 w-10 bg-gray-300 rounded-sm"></div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-2 shadow-sm"
                    >
                        <span>Donate {amount > 0 ? `£${amount}` : ""} Securely</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </button>
                    
                    {/* Trust Signals */}
                    <div className="mt-5 flex flex-col items-center justify-center space-y-2 opacity-85">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-600">
                            <svg className="w-4 h-4 text-akhirah-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            100% Secure Payment
                        </div>
                        <p className="text-xs text-gray-400 text-center max-w-sm leading-relaxed">
                            Your transaction is encrypted and processed securely by our vetted payment gateway. We do not store your card details.
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
}
