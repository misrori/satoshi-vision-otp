import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import otpLogo from "@/assets/otp-logo-transparent.png";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <div 
        className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)`
        }}
      >
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        
        <div className="relative z-10 text-center max-w-md mx-auto">
          <img 
            src={otpLogo} 
            alt="Satoshi Vision" 
            className="w-24 h-24 mx-auto mb-8 drop-shadow-2xl"
          />
          
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Satoshi Vision
          </h1>
          
          <p className="text-lg text-primary-foreground/90 mb-8">
            Kezeld zökkenőmentesen fiat és kripto eszközeidet egy biztonságos helyen
          </p>
          
          <div className="space-y-4">
            <Button 
              size="lg" 
              className="w-full bg-card text-card-foreground hover:bg-card/90 shadow-lg"
              onClick={() => navigate('/wallet')}
            >
              Kezdjük
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <p className="text-sm text-primary-foreground/75">
              Megbízható banki partnerünk, most kriptóval
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-card p-6 text-center border-t">
        <p className="text-sm text-muted-foreground">
          Szabályozott • Biztonságos • Egyszerű
        </p>
      </div>
    </div>
  );
};

export default Index;
