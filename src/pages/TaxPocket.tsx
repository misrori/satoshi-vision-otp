import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Send, Info, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

interface TaxRecord {
  id: string;
  transactionId: string;
  profit: number;
  taxAmount: number;
  date: Date;
  sent: boolean;
}

const TaxPocket = () => {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);

  const taxRecords: TaxRecord[] = [
    {
      id: 'TAX001',
      transactionId: 'TX003',
      profit: 5000,
      taxAmount: 750,
      date: new Date('2025-01-08T16:45:00'),
      sent: false
    },
    {
      id: 'TAX002',
      transactionId: 'TX007',
      profit: 12000,
      taxAmount: 1800,
      date: new Date('2024-12-15T10:30:00'),
      sent: false
    },
    {
      id: 'TAX003',
      transactionId: 'TX012',
      profit: 8500,
      taxAmount: 1275,
      date: new Date('2024-11-22T14:15:00'),
      sent: true
    }
  ];

  const totalTaxDue = taxRecords
    .filter(r => !r.sent)
    .reduce((sum, r) => sum + r.taxAmount, 0);

  const totalTaxPaid = taxRecords
    .filter(r => r.sent)
    .reduce((sum, r) => sum + r.taxAmount, 0);

  const handleSendToNAV = () => {
    setIsSending(true);
    
    setTimeout(() => {
      setIsSending(false);
      toast.success("Adófizetés sikeresen elküldve a NAV-hoz!");
      navigate('/confirmation', {
        state: {
          type: 'tax',
          amount: totalTaxDue,
          recipient: 'NAV (Nemzeti Adó- és Vámhivatal)'
        }
      });
    }, 2000);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('hu-HU', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/wallet')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold ml-4">Adótárca</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Alert className="mb-6 border-primary/20 bg-primary/5">
          <Info className="h-4 w-4 text-primary" />
          <AlertTitle>Automatizált Adókezelés</AlertTitle>
          <AlertDescription>
            Az OTP automatikusan kiszámítja és elkülöníti a kripto nyereség 15%-át adóra. 
            Fizess kripto adókat a NAV-hoz egyetlen kattintással.
          </AlertDescription>
        </Alert>

        <Card className="p-6 mb-6 bg-gradient-to-br from-primary to-accent text-primary-foreground">
          <p className="text-sm opacity-90 mb-2">Fizetendő Adó (15% a nyereségből)</p>
          <h2 className="text-4xl font-bold mb-4">
            {totalTaxDue.toLocaleString('hu-HU')} Ft
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-xs opacity-75 mb-1">Összes Nyereség</p>
              <p className="text-lg font-semibold">
                {taxRecords.filter(r => !r.sent).reduce((sum, r) => sum + r.profit, 0).toLocaleString()} Ft
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-xs opacity-75 mb-1">Már Fizetve</p>
              <p className="text-lg font-semibold">
                {totalTaxPaid.toLocaleString()} Ft
              </p>
            </div>
          </div>

          <Button 
            className="w-full bg-card text-card-foreground hover:bg-card/90"
            size="lg"
            onClick={handleSendToNAV}
            disabled={totalTaxDue === 0 || isSending}
          >
            {isSending ? (
              <>Küldés a NAV-hoz...</>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Adó küldése a NAV-hoz
              </>
            )}
          </Button>
        </Card>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-1">
            Adórekordok
          </h3>

          {taxRecords.map((record) => (
            <Card key={record.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">
                      Tranzakció {record.transactionId}
                    </h3>
                    <Badge variant={record.sent ? 'default' : 'secondary'}>
                      {record.sent ? (
                        <><CheckCircle2 className="h-3 w-3 mr-1" /> Fizetve</>
                      ) : (
                        'Függőben'
                      )}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {formatDate(record.date)}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Nyereség</p>
                      <p className="font-semibold">{record.profit.toLocaleString()} Ft</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Adó (15%)</p>
                      <p className="font-semibold text-primary">{record.taxAmount.toLocaleString()} Ft</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            Az adó automatikusan kerül kiszámításra a magyar szabályozás szerint (15% a kripto nyereségből)
          </p>
        </div>
      </main>
    </div>
  );
};

export default TaxPocket;
