import { Navbar } from "@/components/navbar-main"; 
import Image from "next/image";
import MeshGraph from "@/components/home-mesh-graph";

export default function HomePage() {
return (
<div className="min-h-screen">
<Navbar />
<main className="p-8 mx-auto">


<div className="flex justify-around place-items-center">
<div>
<Image
  alt="logo"
  width={450}
  height={450}
  src="/dog.png"
  style={{ transform: "rotate(-10deg)" }}
/>
</div>
<div className="flex flex-col items-center justify-center text-center gap-10 ">
    <div className="h-0 w-0 md:w-full md:h-[380px] mb-[-10%]">
    <MeshGraph className="h-full w-full" />
  </div>
  
  <h1 className="text-3xl font-thin italic font-serif">Talk to your documents <br/> Just Like you Talk to your Friend</h1>
  <p className="text-slate-600 mb-6 underline underline-offset-2">
     Give AI the context of your documents.
  </p>

</div>

</div>
<br/>
<div className="flex flex-wrap gap-4 justify-center items-center">
  <p className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-md hover:bg-blue-200 transition duration-300">⭐ Multimodal RAG</p>
  <p className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-md hover:bg-blue-200 transition duration-300">Context-Aware AI</p>
  <p className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-md hover:bg-blue-200 transition duration-300">Realtime Sync</p>
  <p className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-md hover:bg-blue-200 transition duration-300">Personal Knowledge Library</p>
  <p className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-md hover:bg-blue-200 transition duration-300">Smart Integrations (Drive, Slack)</p>
  <p className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-md hover:bg-blue-200 transition duration-300">Up-to-Date Insights</p>
</div>


</main>
</div>
);
}