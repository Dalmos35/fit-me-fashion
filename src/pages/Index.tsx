import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Donation Banner */}
      <div className="bg-paypal/10 border-b border-paypal/20 py-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center">
          <Button 
            asChild 
            size="sm"
            className="bg-paypal hover:bg-paypal-hover text-paypal-foreground text-xs px-4 py-2 rounded-md transition-colors duration-200 flex items-center gap-1.5"
          >
            <a href="https://paypal.me/yourusername" target="_blank" rel="noopener noreferrer">
              <Heart className="w-3 h-3" />
              Support us
            </a>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center space-y-8 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Simple One-Time Use App
            </h1>
            <p className="text-xl text-muted-foreground">
              No registration required - just use it directly!
            </p>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground">
              Simple, fast, and no data stored!
            </p>
            <Button size="lg" className="px-8 py-4 text-lg">
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Donation Banner */}
      <div className="bg-paypal/10 border-t border-paypal/20 py-3 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Found this helpful?</p>
            <Button 
              asChild 
              size="sm"
              className="bg-paypal hover:bg-paypal-hover text-paypal-foreground text-xs px-4 py-2 rounded-md transition-colors duration-200 flex items-center gap-1.5 mx-auto"
            >
              <a href="https://paypal.me/yourusername" target="_blank" rel="noopener noreferrer">
                <Heart className="w-3 h-3" />
                Donate via PayPal
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
