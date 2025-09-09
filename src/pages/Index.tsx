import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="mb-4 text-4xl font-bold">Simple One-Time Use App</h1>
          <p className="text-xl text-muted-foreground">No registration required - just use it directly!</p>
        </div>
        
        <div className="space-y-4">
          <p className="text-lg text-muted-foreground">Found this helpful? Consider supporting!</p>
          <Button 
            asChild 
            className="bg-paypal hover:bg-paypal-hover text-paypal-foreground font-semibold px-8 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2 mx-auto"
          >
            <a href="https://paypal.me/yourusername" target="_blank" rel="noopener noreferrer">
              <Heart className="w-5 h-5" />
              Donate via PayPal
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">Simple, fast, and no data stored!</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
