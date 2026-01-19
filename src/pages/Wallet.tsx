import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, Send, QrCode, TrendingUp, History, Wallet2, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import otpLogo from "@/assets/otp-logo.png";
import { AreaChart, Area, YAxis, ResponsiveContainer } from 'recharts';

const Wallet = () => {
  const navigate = useNavigate();

  const balances = {
    huf: 21000000,
    usdc: 40000,
    bitcoin: 0.12,
    taxDue: 2550
  };

  // Simple 1-month price data for USDC/HUF
  const monthPriceData = [
    { value: 375 }, { value: 378 }, { value: 376 }, { value: 379 }, { value: 380 },
    { value: 382 }, { value: 381 }, { value: 383 }, { value: 380 }, { value: 378 },
    { value: 379 }, { value: 381 }, { value: 380 }, { value: 382 }, { value: 385 },
    { value: 383 }, { value: 384 }, { value: 382 }, { value: 380 }, { value: 381 },
    { value: 379 }, { value: 380 }, { value: 382 }, { value: 384 }, { value: 383 },
    { value: 385 }, { value: 387 }, { value: 386 }, { value: 388 }, { value: 390 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <img src={otpLogo} alt="Satoshi Vision" className="w-10 h-10" />
          <h1 className="text-xl font-bold">Pénztárcám</h1>
          <Button variant="ghost" size="sm" onClick={() => navigate('/price-chart')}>
            <TrendingUp className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 pb-24">
        <Card className="p-6 mb-6 bg-gradient-to-br from-primary to-accent text-primary-foreground">
          <p className="text-sm opacity-90 mb-2">Teljes Egyenleg (HUF)</p>
          <h2 className="text-4xl font-bold mb-6">
            {balances.huf.toLocaleString('hu-HU')} Ft
          </h2>
          
          <div className="grid grid-cols-4 gap-2">
            <Button 
              variant="secondary" 
              className="flex-col h-auto py-3"
              onClick={() => navigate('/buy-sell')}
            >
              <ArrowDownLeft className="h-5 w-5 mb-1" />
              <span className="text-xs">Vétel</span>
            </Button>
            <Button 
              variant="secondary" 
              className="flex-col h-auto py-3"
              onClick={() => navigate('/buy-sell?mode=sell')}
            >
              <ArrowUpRight className="h-5 w-5 mb-1" />
              <span className="text-xs">Eladás</span>
            </Button>
            <Button 
              variant="secondary" 
              className="flex-col h-auto py-3"
              onClick={() => navigate('/send-receive?mode=send')}
            >
              <Send className="h-5 w-5 mb-1" />
              <span className="text-xs">Küldés</span>
            </Button>
            <Button 
              variant="secondary" 
              className="flex-col h-auto py-3"
              onClick={() => navigate('/send-receive?mode=receive')}
            >
              <QrCode className="h-5 w-5 mb-1" />
              <span className="text-xs">Fogadás</span>
            </Button>
          </div>
        </Card>

        <Card className="p-6 mb-6 bg-gradient-to-br from-card to-muted/20">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">USDC/HUF Árfolyam</p>
              <p className="text-3xl font-bold mt-1">390 Ft</p>
              <p className="text-sm text-success font-semibold mt-1">+2.67% (30 nap)</p>
            </div>
          </div>
          <div className="w-full h-24 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthPriceData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2.5}
                  fill="url(#colorValue)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* MiCA Regulation Info Card */}
        <Card className="p-4 mb-6 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-1">
                MiCA Szabályozás – Tárcacím Ellenőrzés
              </h3>
              <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed mb-3">
                A 2024/1114 EU MiCA rendelet és a magyar 2024. évi LXXX. törvény értelmében a pénzügyi szolgáltatóknak 
                kötelező ellenőrizniük a kriptoeszköz-átutalásokhoz használt tárcacímeket. Ez véd a pénzmosás és a 
                szankcionált címekhez kapcsolódó tranzakciók ellen.
              </p>
              <Button 
                size="sm" 
                variant="outline"
                className="bg-white dark:bg-blue-900 border-blue-300 text-blue-700 dark:text-blue-200 hover:bg-blue-100"
                onClick={() => navigate('/wallet-check')}
              >
                <ShieldCheck className="h-4 w-4 mr-2" />
                Tárcacím Ellenőrzése
              </Button>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-1">
            Gyors Műveletek
          </h3>
          
          <div className="grid grid-cols-3 gap-3">
            <Card 
              className="p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate('/transaction-history')}
            >
              <History className="h-6 w-6 mb-2 text-primary" />
              <p className="font-semibold text-sm">Előzmények</p>
            </Card>
            
            <Card 
              className="p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer relative"
              onClick={() => navigate('/tax-pocket')}
            >
              <Wallet2 className="h-6 w-6 mb-2 text-primary" />
              <p className="font-semibold text-sm">Adótárca</p>
              {balances.taxDue > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">!</span>
                </div>
              )}
            </Card>

            <Card 
              className="p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate('/wallet-check')}
            >
              <ShieldCheck className="h-6 w-6 mb-2 text-primary" />
              <p className="font-semibold text-sm">Ellenőrzés</p>
            </Card>
          </div>
        </div>

        <div className="space-y-3 mt-6">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-1">
            Eszközeid
          </h3>
          
          <Card 
            className="p-4 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => navigate('/buy-sell')}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">$</span>
              </div>
              <div>
                <h4 className="font-semibold">USDC</h4>
                <p className="text-sm text-muted-foreground">USD Coin</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold">${balances.usdc.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground">{balances.usdc.toFixed(2)} USDC</p>
            </div>
          </Card>

          <Card 
            className="p-4 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer opacity-75"
            onClick={() => navigate('/bitcoin')}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                <span className="text-lg font-bold text-warning">₿</span>
              </div>
              <div>
                <h4 className="font-semibold">Bitcoin</h4>
                <p className="text-sm text-muted-foreground">BTC</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold">${(balances.bitcoin * 45000).toFixed(2)}</p>
              <p className="text-sm text-muted-foreground">{balances.bitcoin} BTC</p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Wallet;
