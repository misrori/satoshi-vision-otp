import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from "react";

const PriceChart = () => {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y'>('1D');

  // Mock data for USDC/HUF price over time
  const generateMockData = (period: string) => {
    const basePrice = 380;
    const dataPoints = period === '1D' ? 24 : period === '1W' ? 7 : period === '1M' ? 30 : 12;
    
    return Array.from({ length: dataPoints }, (_, i) => {
      const variance = (Math.random() - 0.5) * 2;
      return {
        time: period === '1D' ? `${i}:00` : 
              period === '1W' ? `Day ${i + 1}` :
              period === '1M' ? `${i + 1}` :
              `M${i + 1}`,
        price: basePrice + variance,
        uv: basePrice + variance
      };
    });
  };

  const chartData = generateMockData(timeframe);
  const currentPrice = 380.25;
  const priceChange = 1.2;
  const priceChangePercent = 0.32;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/wallet')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold ml-4">USDC Árfolyam</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Card className="p-6 mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-3xl font-bold">
                {currentPrice.toFixed(2)} HUF
              </h2>
              <div className={`flex items-center gap-1 ${priceChange >= 0 ? 'text-success' : 'text-destructive'}`}>
                {priceChange >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                <span className="font-semibold">
                  {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)} ({priceChangePercent}%)
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              1 USDC = {currentPrice.toFixed(2)} HUF
            </p>
          </div>

          <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as typeof timeframe)} className="mb-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="1D">1D</TabsTrigger>
              <TabsTrigger value="1W">1W</TabsTrigger>
              <TabsTrigger value="1M">1M</TabsTrigger>
              <TabsTrigger value="1Y">1Y</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  domain={['dataMin - 2', 'dataMax + 2']}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => Math.round(value).toString()}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value.toFixed(2)} HUF`, 'Ár']}
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-4">Piaci Statisztikák</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">24ó Csúcs</p>
              <p className="font-semibold">381.50 HUF</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">24ó Mély</p>
              <p className="font-semibold">379.20 HUF</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">24ó Forgalom</p>
              <p className="font-semibold">12.5M USDC</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Piaci Érték</p>
              <p className="font-semibold">$38.2B</p>
            </div>
          </div>
        </Card>

        <div className="mt-6 bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            Az árak valós időben frissülnek a globális piacokról
          </p>
        </div>
      </main>
    </div>
  );
};

export default PriceChart;
