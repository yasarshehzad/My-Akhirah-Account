import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PublicPageIntro from "@/components/layout/PublicPageIntro";
import DonationForm from "@/components/forms/DonationForm";

export const metadata: Metadata = {
    title: "Donate | My Akhirah Account",
    description: "Support appeals and programmes through My Akhirah Account.",
};

type Props = {
    searchParams: Promise<{ cancelled?: string }>;
};

export default async function DonatePage({ searchParams }: Props) {
    const sp = await searchParams;
    const cancelled = sp.cancelled === "true";

    return (
        <main className="min-w-0 flex-1 bg-purity-white pb-16">
            <PublicPageIntro
                title="Make a Donation"
                description="Your generosity can transform lives. Select an amount and fund to proceed to our secure checkout."
            >
                {cancelled ? (
                    <p
                        className="mb-6 rounded-sm border border-akhirah-teal/20 bg-mercy-mint/60 px-4 py-3 text-sm text-account-black"
                        role="status"
                    >
                        Checkout was cancelled. No payment was taken. You can start again below or browse live appeals.
                    </p>
                ) : null}
                <div className="flex flex-col sm:flex-row gap-4 mb-2">
                    <Link href="/campaigns" className="btn border-2 border-akhirah-teal text-akhirah-teal hover:bg-mercy-mint text-sm font-bold text-center px-6 py-2 rounded-sm transition-colors">
                        Browse campaigns
                    </Link>
                    <Link href="/programmes" className="btn border-2 border-transparent hover:border-gray-200 text-account-black text-sm font-semibold text-center px-6 py-2 rounded-sm transition-colors">
                        Explore programmes
                    </Link>
                </div>
            </PublicPageIntro>

            <section className="container-custom max-w-5xl mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-start">
                    {/* Main Donation Entry UI */}
                    <div className="order-2 lg:order-1">
                        <Suspense fallback={<div className="h-96 bg-gray-50 animate-pulse border border-gray-100 rounded-sm"></div>}>
                            <DonationForm />
                        </Suspense>
                    </div>

                    {/* Impact / Where your donation goes Block */}
                    <div className="order-1 lg:order-2 space-y-6">
                        <div className="bg-mercy-mint/40 border border-akhirah-teal/10 p-6 md:p-8 rounded-sm">
                            <h3 className="text-xl font-bold text-account-black mb-4 flex items-center gap-2">
                                <svg className="w-6 h-6 text-akhirah-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                Where your donation goes
                            </h3>
                            <div className="space-y-4 text-account-black/75 text-sm leading-relaxed">
                                <p>
                                    At My Akhirah Account, we are committed to <strong className="text-account-black">100% transparency</strong>. When you donate to a specific appeal or fund, we ensure it reaches the intended beneficiaries as quickly and effectively as possible.
                                </p>
                                <ul className="space-y-3 mt-4">
                                    <li className="flex gap-3">
                                        <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-akhirah-teal/20 text-akhirah-teal flex items-center justify-center">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                        </div>
                                        <span><strong>Verified Local Partners:</strong> We work directly with vetted NGOs on the ground.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-akhirah-teal/20 text-akhirah-teal flex items-center justify-center">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                        </div>
                                        <span><strong>Zakat Policy:</strong> All Zakat funds are kept separate and distributed strictly according to Islamic guidelines.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-akhirah-teal/20 text-akhirah-teal flex items-center justify-center">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                        </div>
                                        <span><strong>Zero Waste:</strong> We prioritize sustainable aid, like water wells (Sadaqah Jariyah) that benefit communities for years to come.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
