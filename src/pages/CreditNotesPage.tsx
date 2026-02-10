import React, { useState } from 'react';
import { CreditNote } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { CreditCard, Printer } from 'lucide-react';

const CreditNotesPage: React.FC = () => {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [clientId, setClientId] = useState('');

  const creditNotes: CreditNote[] = JSON.parse(localStorage.getItem('gv_credit_notes') || '[]');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) {
      toast({ title: 'Erreur', description: 'Veuillez saisir un montant.', variant: 'destructive' });
      return;
    }

    const note: CreditNote = {
      id: crypto.randomUUID(),
      amount: parseFloat(amount),
      clientId: clientId || undefined,
      date: new Date().toISOString(),
      used: false,
    };

    const notes = [...creditNotes, note];
    localStorage.setItem('gv_credit_notes', JSON.stringify(notes));
    setAmount('');
    setClientId('');
    toast({ title: 'Ticket avoir créé' });
  };

  const formatCurrency = (v: number) => `${v.toFixed(0)} FCFA`;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <CreditCard className="h-5 w-5" /> Tickets Avoir
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label>Montant (FCFA)</Label>
                <Input type="number" min="0" value={amount} onChange={e => setAmount(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>ID Client (optionnel)</Label>
                <Input value={clientId} onChange={e => setClientId(e.target.value)} />
              </div>
              <Button type="submit" className="w-full">Créer le ticket avoir</Button>
            </form>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {creditNotes.length === 0 && (
                  <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">Aucun ticket avoir</TableCell></TableRow>
                )}
                {creditNotes.map(note => (
                  <TableRow key={note.id}>
                    <TableCell>{new Date(note.date).toLocaleDateString('fr-FR')}</TableCell>
                    <TableCell className="font-bold">{formatCurrency(note.amount)}</TableCell>
                    <TableCell>{note.clientId || '—'}</TableCell>
                    <TableCell>
                      <Badge variant={note.used ? 'secondary' : 'default'}>
                        {note.used ? 'Utilisé' : 'Disponible'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreditNotesPage;
