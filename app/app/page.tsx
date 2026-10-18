import { cookies } from "next/headers";
import ConsentGate from "@/components/forms/consent-gate";

const Page = async () => {
  const consent = (await cookies()).get("consent")?.value;

  return (
    <main className="w-11/12 max-w-2xl flex flex-col items-start justify-center py-8">
      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-4">Let’s Take a Look at Your Skin</h1>
      <ConsentGate initialConsent={consent} />
    </main>
  );
};

export default Page;