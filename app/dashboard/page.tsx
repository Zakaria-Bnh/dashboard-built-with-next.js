import { lusitana } from '@/app/ui/fonts';
export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <h1 className={`${lusitana.className} text-4xl font-bold`}>Dashboard</h1>
    </div>
  );
}