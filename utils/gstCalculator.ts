
import { InvoiceData } from '../types';

export const calculateTotals = (invoice: InvoiceData) => {
  const subtotal = invoice.items.reduce((acc, item) => acc + item.amount, 0);
  
  let discountAmount = 0;
  if (invoice.discountType === 'Percentage') {
    discountAmount = (subtotal * invoice.discount) / 100;
  } else {
    discountAmount = invoice.discount;
  }
  
  const amountAfterDiscount = subtotal - discountAmount;
  
  // Calculate proportionate discount for each item to compute tax correctly on discounted price
  const discountFactor = subtotal > 0 ? (amountAfterDiscount / subtotal) : 1;
  
  const isInterstate = invoice.company.state !== invoice.customer.state;
  
  let totalCgst = 0;
  let totalSgst = 0;
  let totalIgst = 0;

  invoice.items.forEach(item => {
    const discountedItemAmount = item.amount * discountFactor;
    const itemGstRate = item.gstRate || 0;

    if (isInterstate) {
      totalIgst += discountedItemAmount * (itemGstRate / 100);
    } else {
      totalCgst += discountedItemAmount * (itemGstRate / 200); // 9% if GST is 18%
      totalSgst += discountedItemAmount * (itemGstRate / 200);
    }
  });
  
  const totalWithTax = amountAfterDiscount + totalCgst + totalSgst + totalIgst;
  const grandTotal = Math.round(totalWithTax + (invoice.roundOff || 0));
  const roundOffVal = grandTotal - totalWithTax;

  return {
    subtotal,
    discountAmount,
    amountAfterDiscount,
    cgst: totalCgst,
    sgst: totalSgst,
    igst: totalIgst,
    roundOff: roundOffVal,
    grandTotal,
    isInterstate
  };
};

export const numberToWords = (num: number): string => {
  const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const inWords = (n: any): string => {
    if ((n = n.toString()).length > 9) return 'overflow';
    const n_match = ('000000000' + n).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n_match) return '';
    let str = '';
    str += n_match[1] !== '00' ? (a[Number(n_match[1])] || b[Number(n_match[1][0])] + ' ' + a[Number(n_match[1][1])]) + 'Crore ' : '';
    str += n_match[2] !== '00' ? (a[Number(n_match[2])] || b[Number(n_match[2][0])] + ' ' + a[Number(n_match[2][1])]) + 'Lakh ' : '';
    str += n_match[3] !== '00' ? (a[Number(n_match[3])] || b[Number(n_match[3][0])] + ' ' + a[Number(n_match[3][1])]) + 'Thousand ' : '';
    str += n_match[4] !== '0' ? (a[Number(n_match[4])] || b[Number(n_match[4][0])] + ' ' + a[Number(n_match[4][1])]) + 'Hundred ' : '';
    str += n_match[5] !== '00' ? ((str !== '') ? 'and ' : '') + (a[Number(n_match[5])] || b[Number(n_match[5][0])] + ' ' + a[Number(n_match[5][1])]) : '';
    return str;
  };

  const amount = Math.floor(num);
  const words = inWords(amount);
  return words ? words + 'Rupees Only' : 'Zero Rupees';
};

export const formatCurrency = (num: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(num);
};
