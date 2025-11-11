import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Send, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'send' | 'receive';
  amount: number;
  currency: 'HUF' | 'USDC' | 'BTC';
  secondaryAmount?: number;
  secondaryCurrency?: 'HUF' | 'USDC';
  date: Date;
  status: 'completed' | 'pending';
  reference?: string;
}

const TransactionHistory = () => {
  const navigate = useNavigate();

  const transactions: Transaction[] = [
    {
      id: 'TX001',
      type: 'buy',
      amount: 500,
      currency: 'USDC',
      secondaryAmount: 190000,
      secondaryCurrency: 'HUF',
      date: new Date('2025-01-10T14:30:00'),
      status: 'completed',
      reference: '0xa1b2c3...'
    },
    {
      id: 'TX002',
      type: 'send',
      amount: 150,
      currency: 'USDC',
      date: new Date('2025-01-09T10:15:00'),
      status: 'completed',
      reference: '0xd4e5f6...'
    },
    {
      id: 'TX003',
      type: 'sell',
      amount: 300,
      currency: 'USDC',
      secondaryAmount: 114000,
      secondaryCurrency: 'HUF',
      date: new Date('2025-01-08T16:45:00'),
      status: 'completed',
      reference: '0xg7h8i9...'
    },
    {
      id: 'TX004',
      type: 'receive',
      amount: 200,
      currency: 'USDC',
      date: new Date('2025-01-07T12:20:00'),
      status: 'completed',
      reference: '0xj1k2l3...'
    },
    {
      id: 'TX005',
      type: 'buy',
      amount: 1000,
      currency: 'USDC',
      secondaryAmount: 380000,
      secondaryCurrency: 'HUF',
      date: new Date('2025-01-05T09:00:00'),
      status: 'completed',
      reference: '0xm4n5o6...'
    }
  ];

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'buy':
        return <ArrowDownLeft className="h-5 w-5 text-success" />;
      case 'sell':
        return <ArrowUpRight className="h-5 w-5 text-primary" />;
      case 'send':
        return <Send className="h-5 w-5 text-warning" />;
      case 'receive':
        return <Download className="h-5 w-5 text-success" />;
    }
  };

  const getTransactionTitle = (type: Transaction['type']) => {
    switch (type) {
      case 'buy': return 'USDC Vásárlás';
      case 'sell': return 'USDC Eladás';
      case 'send': return 'USDC Küldés';
      case 'receive': return 'USDC Fogadás';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('hu-HU', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/wallet')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold ml-4">Tranzakciós Előzmények</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Összes Tranzakció</h2>
            <p className="text-sm text-muted-foreground">
              {transactions.length} összes tranzakció
            </p>
          </div>
          <Button variant="outline" size="sm">
            Szűrő
          </Button>
        </div>

        <div className="space-y-3">
          {transactions.map((transaction) => (
            <Card 
              key={transaction.id} 
              className="p-4 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold">
                        {getTransactionTitle(transaction.type)}
                      </h3>
                      <Badge 
                        variant={transaction.status === 'completed' ? 'default' : 'secondary'}
                        className="ml-2"
                      >
                        {transaction.status === 'completed' ? 'Teljesítve' : 'Folyamatban'}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {formatDate(transaction.date)}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">
                          {transaction.amount} {transaction.currency}
                        </p>
                        {transaction.secondaryAmount && (
                          <p className="text-sm text-muted-foreground">
                            ≈ {transaction.secondaryAmount.toLocaleString()} {transaction.secondaryCurrency}
                          </p>
                        )}
                      </div>
                      
                      {transaction.reference && (
                        <p className="text-xs text-muted-foreground font-mono">
                          {transaction.reference}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            A tranzakciós előzmények vége
          </p>
        </div>
      </main>
    </div>
  );
};

export default TransactionHistory;
