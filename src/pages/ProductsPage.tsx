import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockProducts, mockCategories } from '@/data/mock-data';

const ProductsPage: React.FC = () => {
  const getCategoryName = (id: string) => mockCategories.find(c => c.id === id)?.name || '—';
  const formatCurrency = (v: number) => `${v.toFixed(0)} FCFA`;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <UtensilsCrossed className="h-5 w-5" /> Gestion des Produits
      </h2>
      <Card className="border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead className="text-right">Prix HT</TableHead>
                <TableHead className="text-right">TVA</TableHead>
                <TableHead className="text-right">Prix TTC</TableHead>
                <TableHead className="text-right">Stock</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProducts.map(p => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>{getCategoryName(p.categoryId)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(p.priceHT)}</TableCell>
                  <TableCell className="text-right">{p.tvaRate}%</TableCell>
                  <TableCell className="text-right font-bold">{formatCurrency(p.priceHT * (1 + p.tvaRate / 100))}</TableCell>
                  <TableCell className="text-right">{p.stock}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductsPage;
