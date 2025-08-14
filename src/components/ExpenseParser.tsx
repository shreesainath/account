import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface ParsedExpense {
  amount: number | null;
  date: string | null;
  vendor: string | null;
  description: string | null;
  category: string | null;
}

interface ExpenseParserProps {
  extractedText: string;
  onExpenseParsed: (expense: ParsedExpense) => void;
}

export const ExpenseParser: React.FC<ExpenseParserProps> = ({ 
  extractedText, 
  onExpenseParsed 
}) => {
  const [parsedData, setParsedData] = useState<ParsedExpense>(() => 
    parseExpenseFromText(extractedText)
  );

  const handleInputChange = (field: keyof ParsedExpense, value: string) => {
    setParsedData(prev => ({
      ...prev,
      [field]: field === 'amount' ? parseFloat(value) || null : value
    }));
  };

  const handleSave = () => {
    onExpenseParsed(parsedData);
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Parsed Expense Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="amount">Amount</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            value={parsedData.amount || ''}
            onChange={(e) => handleInputChange('amount', e.target.value)}
            placeholder="0.00"
          />
        </div>

        <div>
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={parsedData.date || ''}
            onChange={(e) => handleInputChange('date', e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="vendor">Vendor</Label>
          <Input
            id="vendor"
            value={parsedData.vendor || ''}
            onChange={(e) => handleInputChange('vendor', e.target.value)}
            placeholder="Store name"
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            value={parsedData.description || ''}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Expense description"
          />
        </div>

        <div>
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            value={parsedData.category || ''}
            onChange={(e) => handleInputChange('category', e.target.value)}
            placeholder="e.g., Food, Transport, Office"
          />
        </div>

        <div>
          <Label>Extracted Text</Label>
          <Textarea
            value={extractedText}
            readOnly
            className="h-24 text-xs"
            placeholder="Scanned text will appear here..."
          />
        </div>

        <Button onClick={handleSave} className="w-full">
          Add Expense to Dashboard
        </Button>
      </CardContent>
    </Card>
  );
};

function parseExpenseFromText(text: string): ParsedExpense {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  
  const amountPattern = /[\$₹€£]?(\d+\.?\d*)/g;
  const datePattern = /(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})|(\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2})/;
  
  let amount: number | null = null;
  let date: string | null = null;
  let vendor: string | null = null;
  let description: string | null = null;

  const amounts = text.match(amountPattern)?.map(a => parseFloat(a.replace(/[^\d.]/g, ''))) || [];
  if (amounts.length > 0) {
    amount = Math.max(...amounts);
  }

  const dateMatch = text.match(datePattern);
  if (dateMatch) {
    date = dateMatch[0];
    try {
      const parsedDate = new Date(date);
      date = parsedDate.toISOString().split('T')[0];
    } catch {
      // Keep original if parsing fails
    }
  }

  if (lines.length > 0) {
    vendor = lines[0];
    if (lines.length > 1 && lines[1].length < lines[0].length) {
      vendor = lines[1];
    }
  }

  description = lines.slice(0, 3).join(' ').substring(0, 100);

  return {
    amount,
    date,
    vendor,
    description,
    category: null
  };
}
