import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Expense } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Receipt } from 'lucide-react';

const ExpensesPage: React.FC = () => {
  const { user } = useAuth();
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label || !amount || !category) {
      toast({ title: 'Erreur', description: 'Veuillez remplir tous les champs.', variant: 'destructive' });
      return;
    }

    const expense: Expense = {
      id: crypto.randomUUID(),
      label,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString(),
      userId: user?.id || '',
    };

    const expenses = JSON.parse(localStorage.getItem('gv_expenses') || '[]');
    expenses.push(expense);
    localStorage.setItem('gv_expenses', JSON.stringify(expenses));

    setLabel('');
    setAmount('');
    setCategory('');
    toast({ title: 'Dépense enregistrée' });
  };

  return (
    <div className="max-w-lg">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Receipt className="h-5 w-5" /> Saisie des Dépenses
      </h2>
      <Card className="border-border/50">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Libellé</Label>
              <Input value={label} onChange={e => setLabel(e.target.value)} placeholder="Ex: Achat ingrédients" />
            </div>
            <div className="space-y-2">
              <Label>Montant (FCFA)</Label>
              <Input type="number" min="0" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Catégorie</Label>
              <Input value={category} onChange={e => setCategory(e.target.value)} placeholder="Ex: Fournitures" />
            </div>
            <p className="text-xs text-muted-foreground">
              📎 La pièce jointe (justificatif) sera disponible avec le backend.
            </p>
            <Button type="submit" className="w-full">Enregistrer la dépense</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpensesPage;
