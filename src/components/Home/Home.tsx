import { motion } from "framer-motion";
import background from "../../assets/financeBackground.jpg";
import { Button } from "../generic/Button";
import { Card } from "../generic/Card";
import { CardContent } from "../generic/CardContent";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col">
      <div
        className="relative h-1/2 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className="h-1/2 w-full bg-slate-900"></div>

      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card>
          <CardContent>
            <h1 className="text-3xl font-bold text-center tracking-tight">
              Financial Dashboard
            </h1>
            <p className="text-slate-300 text-center text-sm">
              Track and manage your financial transactions with ease.
            </p>

            <div className="flex flex-col gap-4 w-full mt-4">
              <Button variant="default" size="lg" className="w-full">
                Login
              </Button>
              <Button variant="outline" size="lg" className="w-full">
                Sign Up
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}