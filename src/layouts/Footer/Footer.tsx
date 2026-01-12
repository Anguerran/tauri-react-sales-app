import { StatCard } from "../../modules/Stats/ui/components/Card/StatCard";


const Footer = () => {
  return (
 <div className="py-5  flex justify-end pr-10 gap-5">
  <StatCard title="Total" className="bg-green-600" value={0} currency="FCFA" />
  {/* <StatCard title="Footer" className="bg-blue-600" value={0} currency="FCFA" /> */}
 </div>
  );
};

export default Footer;
